import "server-only";
import { createHash } from "crypto";
import type { Prisma } from "@/generated/prisma/client";
import { db } from "@/lib/db";
import { writeAuditLog } from "@/lib/audit";
import { getResendClient } from "@/lib/email/resendClient";
import { getEmailDeliveryMode, getEmailFromAddress } from "@/lib/email/emailDeliveryConfig";
import { audienceSchema, type AudienceCriteria } from "@/lib/campaigns/audience";
import {
  campaignContentSchema,
  campaignFooter,
  readyLocales,
  renderCampaignHtml,
  renderCampaignText,
  renderSubject,
  versionFor,
  type CampaignContent,
  type CampaignLocale,
} from "@/lib/campaigns/content";
import { createPreferenceToken } from "@/lib/campaigns/preferenceToken.server";
import { countAudience, isDeliverableAddress, resolveAudience, type CampaignKindValue } from "@/services/campaignAudience";

/**
 * CAMPAIGNS1 — campaign lifecycle: DRAFT → SCHEDULED → SENDING → SENT.
 *
 * Sending never happens inside a DB transaction. When a campaign starts, its
 * audience is snapshotted into EmailCampaignRecipient rows (one per address,
 * unique), then PENDING rows are sent in Resend batches of 100 with an
 * idempotency key per batch. A short lease (lockedUntil) keeps the cron tick
 * and a "send now" from sending the same campaign at the same time; a crash
 * mid-way simply resumes from the remaining PENDING rows.
 */

export class CampaignError extends Error {
  constructor(public readonly code: "notFound" | "notEditable" | "notReady" | "emptyAudience" | "pastDate" | "notScheduled" | "emailDisabled") {
    super(code);
  }
}

const BATCH_SIZE = 100;
const LEASE_MS = 5 * 60_000;
const MAX_PER_RUN = 2_000;

export interface CampaignInput {
  name: string;
  category: string;
  kind: CampaignKindValue;
  audience: AudienceCriteria;
  content: CampaignContent;
}

function parseInput(input: CampaignInput) {
  return {
    name: input.name.trim().slice(0, 120) || "Campagne",
    category: input.category,
    kind: input.kind,
    audience: audienceSchema.parse(input.audience) as unknown as Prisma.InputJsonValue,
    content: campaignContentSchema.parse(input.content) as unknown as Prisma.InputJsonValue,
  };
}

export function campaignContentOf(value: unknown): CampaignContent {
  const parsed = campaignContentSchema.safeParse(value);
  return parsed.success ? parsed.data : {};
}

export function campaignAudienceOf(value: unknown): AudienceCriteria {
  return audienceSchema.parse(value ?? {});
}

export async function createCampaign(input: CampaignInput, adminId: string) {
  const campaign = await db.emailCampaign.create({ data: { ...parseInput(input), createdById: adminId } });
  await writeAuditLog({ actorUserId: adminId, action: "campaign.created", entityType: "EmailCampaign", entityId: campaign.id });
  return campaign;
}

export async function updateCampaign(id: string, input: CampaignInput, adminId: string) {
  const { count } = await db.emailCampaign.updateMany({
    where: { id, status: { in: ["DRAFT", "SCHEDULED"] } },
    data: parseInput(input),
  });
  if (count === 0) throw new CampaignError("notEditable");
  await writeAuditLog({ actorUserId: adminId, action: "campaign.updated", entityType: "EmailCampaign", entityId: id });
}

export async function deleteCampaign(id: string, adminId: string) {
  const { count } = await db.emailCampaign.deleteMany({ where: { id, status: "DRAFT" } });
  if (count === 0) throw new CampaignError("notEditable");
  await writeAuditLog({ actorUserId: adminId, action: "campaign.deleted", entityType: "EmailCampaign", entityId: id });
}

export async function duplicateCampaign(id: string, adminId: string, copySuffix: string) {
  const source = await db.emailCampaign.findUnique({ where: { id } });
  if (!source) throw new CampaignError("notFound");
  return createCampaign(
    {
      name: `${source.name} ${copySuffix}`.slice(0, 120),
      category: source.category,
      kind: source.kind,
      audience: campaignAudienceOf(source.audience),
      content: campaignContentOf(source.content),
    },
    adminId
  );
}

/** Schedules (or, with `at` = now, queues for immediate sending). */
export async function scheduleCampaign(id: string, at: Date, baseUrl: string, adminId: string) {
  const campaign = await db.emailCampaign.findUnique({ where: { id } });
  if (!campaign) throw new CampaignError("notFound");
  if (campaign.status !== "DRAFT" && campaign.status !== "SCHEDULED") throw new CampaignError("notEditable");
  if (readyLocales(campaignContentOf(campaign.content)).length === 0) throw new CampaignError("notReady");
  if (at.getTime() < Date.now() - 2 * 60_000) throw new CampaignError("pastDate");
  const count = await countAudience(campaignAudienceOf(campaign.audience), campaign.kind);
  if (count.total === 0) throw new CampaignError("emptyAudience");
  await db.emailCampaign.update({ where: { id }, data: { status: "SCHEDULED", scheduledAt: at, baseUrl } });
  await writeAuditLog({
    actorUserId: adminId,
    action: "campaign.scheduled",
    entityType: "EmailCampaign",
    entityId: id,
    metadata: { scheduledAt: at.toISOString(), audience: count.total, kind: campaign.kind },
  });
  return count;
}

export async function unscheduleCampaign(id: string, adminId: string) {
  const { count } = await db.emailCampaign.updateMany({ where: { id, status: "SCHEDULED" }, data: { status: "DRAFT", scheduledAt: null } });
  if (count === 0) throw new CampaignError("notScheduled");
  await writeAuditLog({ actorUserId: adminId, action: "campaign.unscheduled", entityType: "EmailCampaign", entityId: id });
}

// --- Rendering one message ---------------------------------------------------

interface Message {
  from: string;
  to: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
}

function buildMessage(args: {
  kind: CampaignKindValue;
  content: CampaignContent;
  baseUrl: string;
  campaignId: string | null;
  to: string;
  userId: string | null;
  locale: string;
  firstName: string | null;
  subjectPrefix?: string;
  from: string;
}): Message | null {
  const chosen = versionFor(args.content, args.locale);
  if (!chosen) return null;
  const locale: CampaignLocale = chosen.locale;
  const token = args.userId ? createPreferenceToken(args.userId, args.campaignId) : null;
  const manageUrl = token ? `${args.baseUrl}/${locale}/email-preferences?token=${encodeURIComponent(token)}` : `${args.baseUrl}/${locale}`;
  const footer = campaignFooter(args.kind, locale, manageUrl);
  const render = { locale, version: chosen.version, firstName: args.firstName, footer };
  const message: Message = {
    from: args.from,
    to: args.to,
    subject: `${args.subjectPrefix ?? ""}${renderSubject(chosen.version, args.firstName, locale)}`,
    html: renderCampaignHtml(render),
    text: renderCampaignText(render),
  };
  if (token && args.kind === "MARKETING") {
    // RFC 8058 one-click unsubscribe (required by Gmail / Yahoo for bulk senders).
    message.headers = {
      "List-Unsubscribe": `<${args.baseUrl}/api/email/unsubscribe?token=${encodeURIComponent(token)}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    };
  }
  return message;
}

/** Sends the current editor content to one address (every ready language). */
export async function sendCampaignTest(args: {
  kind: CampaignKindValue;
  content: CampaignContent;
  to: string;
  userId: string;
  firstName: string | null;
  baseUrl: string;
  adminId: string;
}) {
  if (getEmailDeliveryMode() !== "resend") throw new CampaignError("emailDisabled");
  const content = campaignContentSchema.parse(args.content);
  const locales = readyLocales(content);
  if (locales.length === 0) throw new CampaignError("notReady");
  const from = getEmailFromAddress();
  const client = getResendClient();
  for (const locale of locales) {
    const message = buildMessage({ ...args, content, campaignId: null, locale, subjectPrefix: `[TEST ${locale.toUpperCase()}] `, from });
    if (!message) continue;
    const { error } = await client.emails.send(message);
    if (error) throw new Error(`Campaign test delivery failed: ${error.name}`);
  }
  await writeAuditLog({ actorUserId: args.adminId, action: "campaign.testSent", entityType: "EmailCampaign", metadata: { locales } });
  return locales;
}

// --- Sending -----------------------------------------------------------------

async function claim(id: string, now: Date): Promise<boolean> {
  const { count } = await db.emailCampaign.updateMany({
    where: { id, status: { in: ["SCHEDULED", "SENDING"] }, OR: [{ lockedUntil: null }, { lockedUntil: { lt: now } }] },
    data: { lockedUntil: new Date(now.getTime() + LEASE_MS) },
  });
  return count === 1;
}

async function snapshotRecipients(campaignId: string, audience: AudienceCriteria, kind: CampaignKindValue) {
  const members = await resolveAudience(audience, kind);
  await db.emailCampaignRecipient.createMany({
    data: members.map((m) => ({ campaignId, userId: m.userId, email: m.email, locale: m.locale, firstName: m.firstName })),
    skipDuplicates: true,
  });
  const recipientCount = await db.emailCampaignRecipient.count({ where: { campaignId } });
  await db.emailCampaign.update({ where: { id: campaignId }, data: { status: "SENDING", startedAt: new Date(), recipientCount } });
}

async function sendCampaign(campaignId: string): Promise<{ sent: number; failed: number }> {
  const campaign = await db.emailCampaign.findUniqueOrThrow({ where: { id: campaignId } });
  if (campaign.status === "SCHEDULED") await snapshotRecipients(campaign.id, campaignAudienceOf(campaign.audience), campaign.kind);

  const content = campaignContentOf(campaign.content);
  const baseUrl = campaign.baseUrl ?? "https://futuretutor.ca";
  const from = getEmailFromAddress();
  const client = getResendClient();
  let sent = 0;
  let failed = 0;

  while (sent + failed < MAX_PER_RUN) {
    const batch = await db.emailCampaignRecipient.findMany({
      where: { campaignId, status: "PENDING" },
      orderBy: { id: "asc" },
      take: BATCH_SIZE,
    });
    if (batch.length === 0) break;
    // Keep the lease alive while working through a large audience.
    await db.emailCampaign.update({ where: { id: campaignId }, data: { lockedUntil: new Date(Date.now() + LEASE_MS) } });

    const sendable = batch.filter((r) => isDeliverableAddress(r.email));
    const skipped = batch.filter((r) => !isDeliverableAddress(r.email));
    if (skipped.length) {
      await db.emailCampaignRecipient.updateMany({ where: { id: { in: skipped.map((r) => r.id) } }, data: { status: "FAILED", error: "notDeliverable" } });
      failed += skipped.length;
    }
    const messages = sendable.map((r) => ({
      recipient: r,
      message: buildMessage({ kind: campaign.kind, content, baseUrl, campaignId, to: r.email, userId: r.userId, locale: r.locale, firstName: r.firstName, from }),
    }));
    const ready = messages.filter((m): m is { recipient: (typeof batch)[number]; message: Message } => m.message !== null);
    const noContent = messages.filter((m) => m.message === null).map((m) => m.recipient.id);
    if (noContent.length) {
      await db.emailCampaignRecipient.updateMany({ where: { id: { in: noContent } }, data: { status: "FAILED", error: "noContent" } });
      failed += noContent.length;
    }
    if (ready.length === 0) continue;

    const idempotencyKey = `campaign-${campaignId}-${createHash("sha256").update(ready.map((m) => m.recipient.id).join(",")).digest("hex").slice(0, 32)}`;
    const { data, error } = await client.batch.send(ready.map((m) => m.message), { idempotencyKey });
    if (error || !data) {
      const reason = (error?.name ?? "unknown").slice(0, 120);
      await db.emailCampaignRecipient.updateMany({ where: { id: { in: ready.map((m) => m.recipient.id) } }, data: { status: "FAILED", error: reason } });
      failed += ready.length;
      console.error(`[campaigns] batch failed for ${campaignId}: ${reason}`);
      continue;
    }
    const now = new Date();
    await db.$transaction(
      ready.map((m, i) =>
        db.emailCampaignRecipient.update({ where: { id: m.recipient.id }, data: { status: "SENT", sentAt: now, providerMessageId: data.data[i]?.id ?? null } })
      )
    );
    sent += ready.length;
    await new Promise((resolve) => setTimeout(resolve, 600)); // stay under the provider rate limit
  }

  const [sentCount, failedCount, pending] = await Promise.all([
    db.emailCampaignRecipient.count({ where: { campaignId, status: "SENT" } }),
    db.emailCampaignRecipient.count({ where: { campaignId, status: "FAILED" } }),
    db.emailCampaignRecipient.count({ where: { campaignId, status: "PENDING" } }),
  ]);
  await db.emailCampaign.update({
    where: { id: campaignId },
    data: { sentCount, failedCount, lockedUntil: null, ...(pending === 0 ? { status: "SENT", sentAt: new Date() } : {}) },
  });
  if (pending === 0) {
    await writeAuditLog({ action: "campaign.sent", entityType: "EmailCampaign", entityId: campaignId, metadata: { sentCount, failedCount } });
  }
  return { sent, failed };
}

/** Called by the cron tick (every 15 min) and right after "send now". */
export async function processDueCampaigns(now = new Date()) {
  if (getEmailDeliveryMode() !== "resend") return { campaigns: 0, sent: 0, failed: 0, skipped: "emailDisabled" as const };
  const due = await db.emailCampaign.findMany({
    where: { OR: [{ status: "SCHEDULED", scheduledAt: { lte: now } }, { status: "SENDING" }] },
    orderBy: { scheduledAt: "asc" },
    select: { id: true },
    take: 10,
  });
  let sent = 0;
  let failed = 0;
  let campaigns = 0;
  for (const { id } of due) {
    if (!(await claim(id, now))) continue;
    try {
      const result = await sendCampaign(id);
      sent += result.sent;
      failed += result.failed;
      campaigns += 1;
    } catch (error) {
      console.error(`[campaigns] ${id} failed`, error instanceof Error ? error.message : String(error));
      await db.emailCampaign.update({ where: { id }, data: { lockedUntil: null } }).catch(() => undefined);
    }
  }
  return { campaigns, sent, failed };
}

// --- Consent -------------------------------------------------------------------

export async function setMarketingConsent(userId: string, subscribed: boolean, source: string, campaignId?: string | null) {
  const now = new Date();
  await db.user.update({
    where: { id: userId },
    data: subscribed
      ? { marketingEmailOptInAt: now, marketingEmailOptInSource: source, marketingEmailOptOutAt: null }
      : { marketingEmailOptOutAt: now },
  });
  if (!subscribed && campaignId) {
    await db.emailCampaignRecipient.updateMany({ where: { campaignId, userId, unsubscribedAt: null }, data: { unsubscribedAt: now } });
  }
  await writeAuditLog({
    actorUserId: userId,
    action: subscribed ? "marketingEmail.optIn" : "marketingEmail.optOut",
    entityType: "User",
    entityId: userId,
    metadata: { source, campaignId: campaignId ?? null },
  });
}
