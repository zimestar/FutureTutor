import "server-only";
import type { WebhookEventPayload } from "resend";
import { db } from "@/lib/db";
import { writeAuditLog } from "@/lib/audit";

/**
 * CAMPAIGNS2 — delivery statistics for campaign emails, from the Resend
 * webhook (already signature-verified by the route). Matched by the
 * provider message id saved when the batch was sent; each timestamp is set
 * once (first open, first click). A click implies an open (images may be
 * blocked). A spam complaint is treated as an unsubscribe from newsletters.
 * Returns true when the event belonged to a campaign.
 */
export async function recordCampaignEmailEvent(payload: WebhookEventPayload): Promise<boolean> {
  if (!("email_id" in payload.data) || typeof payload.data.email_id !== "string") return false;
  const emailId = payload.data.email_id;
  const at = new Date(payload.created_at);
  const occurredAt = Number.isNaN(at.getTime()) ? new Date() : at;
  const recipient = await db.emailCampaignRecipient.findFirst({
    where: { providerMessageId: emailId },
    select: { id: true, userId: true, campaignId: true, openedAt: true, clickedAt: true, bouncedAt: true, unsubscribedAt: true },
  });
  if (!recipient) return false;

  switch (payload.type) {
    case "email.opened":
      if (!recipient.openedAt) await db.emailCampaignRecipient.update({ where: { id: recipient.id }, data: { openedAt: occurredAt } });
      break;
    case "email.clicked":
      await db.emailCampaignRecipient.update({
        where: { id: recipient.id },
        data: { ...(recipient.clickedAt ? {} : { clickedAt: occurredAt }), ...(recipient.openedAt ? {} : { openedAt: occurredAt }) },
      });
      break;
    case "email.bounced":
      if (!recipient.bouncedAt) await db.emailCampaignRecipient.update({ where: { id: recipient.id }, data: { bouncedAt: occurredAt } });
      break;
    case "email.complained":
      if (!recipient.unsubscribedAt) await db.emailCampaignRecipient.update({ where: { id: recipient.id }, data: { unsubscribedAt: occurredAt } });
      if (recipient.userId) {
        await db.user.update({ where: { id: recipient.userId }, data: { marketingEmailOptOutAt: occurredAt } }).catch(() => undefined);
        await writeAuditLog({
          actorUserId: recipient.userId,
          action: "marketingEmail.optOut",
          entityType: "User",
          entityId: recipient.userId,
          metadata: { source: "spam-complaint", campaignId: recipient.campaignId },
        });
      }
      break;
    default:
      break;
  }
  return true;
}

export interface CampaignStats {
  recipients: number;
  sent: number;
  failed: number;
  opened: number;
  clicked: number;
  bounced: number;
  unsubscribed: number;
  openRate: number | null;
  clickRate: number | null;
}

export async function campaignStats(campaignIds: string[]): Promise<Map<string, CampaignStats>> {
  const result = new Map<string, CampaignStats>();
  if (campaignIds.length === 0) return result;
  const [all, sent, failed, opened, clicked, bounced, unsubscribed] = await Promise.all(
    [
      {},
      { status: "SENT" as const },
      { status: "FAILED" as const },
      { openedAt: { not: null } },
      { clickedAt: { not: null } },
      { bouncedAt: { not: null } },
      { unsubscribedAt: { not: null } },
    ].map((where) => db.emailCampaignRecipient.groupBy({ by: ["campaignId"], where: { campaignId: { in: campaignIds }, ...where }, _count: { _all: true } }))
  );
  const pick = (rows: typeof all, id: string) => rows.find((r) => r.campaignId === id)?._count._all ?? 0;
  for (const id of campaignIds) {
    const s = pick(sent, id);
    const o = pick(opened, id);
    const c = pick(clicked, id);
    result.set(id, {
      recipients: pick(all, id),
      sent: s,
      failed: pick(failed, id),
      opened: o,
      clicked: c,
      bounced: pick(bounced, id),
      unsubscribed: pick(unsubscribed, id),
      openRate: s ? Math.round((o / s) * 100) : null,
      clickRate: s ? Math.round((c / s) * 100) : null,
    });
  }
  return result;
}
