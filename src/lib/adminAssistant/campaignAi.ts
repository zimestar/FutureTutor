import "server-only";
import { after } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getAppBaseUrl } from "@/lib/appUrl";
import { AUDIENCE_ROLES, CAMPAIGN_CATEGORIES, TUTOR_STAGES, audienceSchema, emptyAudience } from "@/lib/campaigns/audience";
import { campaignContentSchema, readyLocales, renderCampaignText, campaignFooter, type CampaignBlock, type CampaignContent } from "@/lib/campaigns/content";
import { albertaLocalToUtc, CAMPAIGN_TIME_ZONE, utcToAlbertaLocal } from "@/lib/campaigns/time";
import { countAudience } from "@/services/campaignAudience";
import {
  campaignAudienceOf,
  campaignContentOf,
  createCampaign,
  processDueCampaigns,
  scheduleCampaign,
  updateCampaign,
} from "@/services/emailCampaigns";
import { campaignStats } from "@/services/campaignEmailEvents";
import type { AdminAction, Locale } from "./actions";
import type { AdminTool } from "./tools";

/**
 * CAMPAIGNS2 — Claude prepares email campaigns from the admin dashboard.
 * Read tools look at campaigns, audiences and the image library. The two
 * actions (save a draft, schedule / send) only PREPARE a confirmation card:
 * nothing is created or sent until the super administrator clicks Confirm.
 */

const L = (locale: Locale, fr: string, en: string) => (locale === "fr" ? fr : en);

const audienceJsonSchema = {
  type: "object",
  description: "Who receives it. Criteria combine with AND; values inside a list combine with OR; an empty list = no filter.",
  properties: {
    roles: { type: "array", items: { type: "string", enum: [...AUDIENCE_ROLES] }, description: "Empty = tutors, students and parents." },
    tutorStages: {
      type: "array",
      items: { type: "string", enum: [...TUTOR_STAGES] },
      description: "Only filters tutors. DRAFT = sign-up not finished, TRAINING = training/exam, INTERVIEW, FINAL_REVIEW, APPROVED.",
    },
    locales: { type: "array", items: { type: "string", enum: ["fr", "en"] } },
    provinces: { type: "array", items: { type: "string" }, description: "Two-letter codes, e.g. AB, ON, QC." },
    signedUpAfter: { type: ["string", "null"], description: "YYYY-MM-DD" },
    signedUpBefore: { type: ["string", "null"], description: "YYYY-MM-DD" },
    verifiedOnly: { type: "boolean" },
  },
};

const blockJsonSchema = {
  type: "object",
  properties: {
    type: { type: "string", enum: ["heading", "text", "image", "button", "divider"] },
    text: { type: "string", description: "heading/text. Text supports **bold**, [label](https://link), {{prenom}} (first name); blank line = new paragraph." },
    url: { type: "string", description: "image: an https URL from list_campaign_images. button: https link (e.g. https://futuretutor.ca/fr/login)." },
    alt: { type: "string", description: "image: short description." },
    href: { type: "string", description: "image: optional https link when clicked." },
    label: { type: "string", description: "button: its text." },
  },
  required: ["type"],
};

const versionJsonSchema = {
  type: "object",
  properties: {
    subject: { type: "string", description: "Subject line, may use {{prenom}}." },
    preheader: { type: "string", description: "One sentence shown after the subject in the inbox." },
    blocks: { type: "array", items: blockJsonSchema },
  },
  required: ["subject", "preheader", "blocks"],
};

// Blocks from the model have no id; ids are added here.
const aiBlock = z.discriminatedUnion("type", [
  z.object({ type: z.literal("heading"), text: z.string().max(200) }),
  z.object({ type: z.literal("text"), text: z.string().max(5000) }),
  z.object({ type: z.literal("image"), url: z.string().max(2000), alt: z.string().max(200).default(""), href: z.string().max(2000).optional() }),
  z.object({ type: z.literal("button"), label: z.string().max(80), url: z.string().max(2000) }),
  z.object({ type: z.literal("divider") }),
]);
const aiVersion = z.object({ subject: z.string().max(200), preheader: z.string().max(200).default(""), blocks: z.array(aiBlock).max(40) });

function withIds(version: z.infer<typeof aiVersion> | undefined) {
  if (!version) return undefined;
  return { ...version, blocks: version.blocks.map((block, i) => ({ id: `ai${i}${Math.random().toString(36).slice(2, 7)}`, ...block })) as CampaignBlock[] };
}

function toContent(input: { fr?: z.infer<typeof aiVersion>; en?: z.infer<typeof aiVersion> }): CampaignContent | null {
  const parsed = campaignContentSchema.safeParse({ fr: withIds(input.fr), en: withIds(input.en) });
  return parsed.success ? parsed.data : null;
}

function plainText(content: CampaignContent, locale: "fr" | "en", kind: "SERVICE" | "MARKETING") {
  const version = content[locale];
  if (!version) return "";
  return renderCampaignText({ locale, version, firstName: locale === "fr" ? "Prénom" : "Firstname", footer: campaignFooter(kind, locale, "(lien)") });
}

const whenFormat = (locale: Locale, at: Date) =>
  new Intl.DateTimeFormat(locale === "fr" ? "fr-CA" : "en-CA", { dateStyle: "full", timeStyle: "short", timeZone: CAMPAIGN_TIME_ZONE }).format(at);

// ── Read tools ───────────────────────────────────────────────────────────

export const CAMPAIGN_TOOLS: AdminTool[] = [
  {
    name: "list_campaigns",
    description: "Email campaigns (latest first): name, category, type, status, scheduled/sent date (Alberta time), recipients, open and click rates. Use before preparing or scheduling.",
    permission: "ADMIN_DASHBOARD_VIEW",
    input: z.object({ status: z.enum(["DRAFT", "SCHEDULED", "SENDING", "SENT"]).optional(), limit: z.number().int().min(1).max(50).optional() }).strict(),
    inputSchema: {
      type: "object",
      properties: { status: { type: "string", enum: ["DRAFT", "SCHEDULED", "SENDING", "SENT"] }, limit: { type: "integer", minimum: 1, maximum: 50 } },
    },
    run: async (input: { status?: "DRAFT" | "SCHEDULED" | "SENDING" | "SENT"; limit?: number }) => {
      const campaigns = await db.emailCampaign.findMany({
        where: input.status ? { status: input.status } : {},
        orderBy: { updatedAt: "desc" },
        take: input.limit ?? 20,
        select: { id: true, name: true, category: true, kind: true, status: true, scheduledAt: true, sentAt: true },
      });
      const stats = await campaignStats(campaigns.map((c) => c.id));
      return campaigns.map((c) => ({
        campaignId: c.id,
        name: c.name,
        category: c.category,
        kind: c.kind,
        status: c.status,
        scheduledAt: c.scheduledAt ? utcToAlbertaLocal(c.scheduledAt) : null,
        sentAt: c.sentAt ? utcToAlbertaLocal(c.sentAt) : null,
        stats: c.status === "SENT" || c.status === "SENDING" ? stats.get(c.id) : undefined,
        page: `/admin/campaigns/${c.id}`,
      }));
    },
  },
  {
    name: "get_campaign",
    description: "One email campaign in full: audience criteria, FR/EN subject and text, schedule, and statistics (sent, opened, clicked, bounced, unsubscribed).",
    permission: "ADMIN_DASHBOARD_VIEW",
    input: z.object({ campaignId: z.string().min(1).max(40) }).strict(),
    inputSchema: { type: "object", properties: { campaignId: { type: "string" } }, required: ["campaignId"] },
    run: async (input: { campaignId: string }) => {
      const c = await db.emailCampaign.findUnique({ where: { id: input.campaignId } });
      if (!c) return { error: "NOT_FOUND" };
      const content = campaignContentOf(c.content);
      const stats = (await campaignStats([c.id])).get(c.id);
      return {
        campaignId: c.id,
        name: c.name,
        category: c.category,
        kind: c.kind,
        status: c.status,
        audience: campaignAudienceOf(c.audience),
        scheduledAt: c.scheduledAt ? utcToAlbertaLocal(c.scheduledAt) : null,
        sentAt: c.sentAt ? utcToAlbertaLocal(c.sentAt) : null,
        readyLanguages: readyLocales(content),
        fr: content.fr ? { subject: content.fr.subject, preheader: content.fr.preheader, blocks: content.fr.blocks } : null,
        en: content.en ? { subject: content.en.subject, preheader: content.en.preheader, blocks: content.en.blocks } : null,
        stats: c.status === "SENT" || c.status === "SENDING" ? stats : undefined,
        page: `/admin/campaigns/${c.id}`,
      };
    },
  },
  {
    name: "count_campaign_audience",
    description: "How many people an audience reaches (total, French, English). MARKETING counts only people who opted in to newsletters; SERVICE counts everyone matching.",
    permission: "ADMIN_DASHBOARD_VIEW",
    input: z.object({ audience: audienceSchema, kind: z.enum(["SERVICE", "MARKETING"]) }).strict(),
    inputSchema: { type: "object", properties: { audience: audienceJsonSchema, kind: { type: "string", enum: ["SERVICE", "MARKETING"] } }, required: ["audience", "kind"] },
    run: async (input: { audience: z.infer<typeof audienceSchema>; kind: "SERVICE" | "MARKETING" }) => countAudience(input.audience, input.kind),
  },
  {
    name: "list_campaign_images",
    description: "Images already uploaded to the campaign image library (https URLs usable in image blocks). You cannot upload images yourself; the administrator uploads them in the editor.",
    permission: "ADMIN_DASHBOARD_VIEW",
    input: z.object({}).strict(),
    inputSchema: { type: "object", properties: {} },
    run: async () =>
      (await db.emailAsset.findMany({ orderBy: { createdAt: "desc" }, take: 40, select: { publicUrl: true, fileName: true, createdAt: true } })).map((a) => ({
        url: a.publicUrl,
        fileName: a.fileName,
        uploaded: a.createdAt.toISOString().slice(0, 10),
      })),
  },
] as AdminTool[];

// ── Actions (confirmation card) ──────────────────────────────────────────

const draftInput = z
  .object({
    campaignId: z.string().min(1).max(40).optional(),
    name: z.string().trim().min(2).max(120),
    category: z.enum(CAMPAIGN_CATEGORIES),
    kind: z.enum(["SERVICE", "MARKETING"]),
    audience: audienceSchema.default(emptyAudience()),
    fr: aiVersion.optional(),
    en: aiVersion.optional(),
  })
  .strict();

const scheduleInput = z
  .object({
    campaignId: z.string().min(1).max(40),
    when: z.string().regex(/^(now|\d{4}-\d{2}-\d{2}T\d{2}:\d{2})$/),
  })
  .strict();

export const CAMPAIGN_ACTIONS: AdminAction[] = [
  {
    name: "prepare_campaign_draft",
    description:
      "Prepare an email campaign DRAFT (new, or replace the content of an existing DRAFT/SCHEDULED campaign with campaignId). Write both French and English versions unless told otherwise, as blocks. The admin sees the audience size and the email on the card; confirming only SAVES the draft (nothing is sent). Then they can review it in the editor or ask you to schedule it.",
    inputSchema: {
      type: "object",
      properties: {
        campaignId: { type: "string", description: "Only to update an existing draft." },
        name: { type: "string", description: "Internal name, e.g. 'Infolettre tuteurs – décembre'." },
        category: { type: "string", enum: [...CAMPAIGN_CATEGORIES] },
        kind: {
          type: "string",
          enum: ["SERVICE", "MARKETING"],
          description: "SERVICE = information about their account/application/platform (sent to the whole audience). MARKETING = newsletter, tips, promotions (only to people who opted in; unsubscribe link added).",
        },
        audience: audienceJsonSchema,
        fr: versionJsonSchema,
        en: versionJsonSchema,
      },
      required: ["name", "category", "kind", "audience"],
    },
    input: draftInput,
    permission: () => "SUPER_ADMIN",
    prepare: async (raw, { locale }) => {
      const input = raw as z.infer<typeof draftInput>;
      const content = toContent(input);
      if (!content) return { ok: false, error: "INVALID_CONTENT (links and images must be https URLs)" };
      if (readyLocales(content).length === 0) return { ok: false, error: "EMPTY_EMAIL: give at least one language a subject and content blocks" };
      if (input.campaignId) {
        const existing = await db.emailCampaign.findUnique({ where: { id: input.campaignId }, select: { status: true } });
        if (!existing) return { ok: false, error: "CAMPAIGN_NOT_FOUND" };
        if (existing.status !== "DRAFT" && existing.status !== "SCHEDULED") return { ok: false, error: "CAMPAIGN_ALREADY_SENT" };
      }
      const count = await countAudience(input.audience, input.kind);
      const shown = content.fr && readyLocales(content).includes("fr") ? "fr" : "en";
      return {
        ok: true,
        preview: {
          title: input.campaignId ? L(locale, "Mettre à jour le brouillon de campagne", "Update the campaign draft") : L(locale, "Enregistrer un brouillon de campagne", "Save a campaign draft"),
          lines: [
            { label: L(locale, "Campagne", "Campaign"), value: input.name },
            { label: L(locale, "Type", "Type"), value: input.kind === "MARKETING" ? L(locale, "Infolettre / promotion (abonnés seulement)", "Newsletter / promotion (subscribers only)") : L(locale, "Information de service", "Service information") },
            { label: L(locale, "Audience", "Audience"), value: L(locale, `${count.total} destinataires (${count.fr} FR · ${count.en} EN)`, `${count.total} recipients (${count.fr} FR · ${count.en} EN)`) },
            { label: L(locale, "Langues prêtes", "Ready languages"), value: readyLocales(content).map((l) => l.toUpperCase()).join(" + ") },
            ...(content.en?.subject && shown === "fr" ? [{ label: L(locale, "Objet EN", "EN subject"), value: content.en.subject }] : []),
          ],
          email: {
            to: L(locale, `${count.total} destinataires`, `${count.total} recipients`),
            subject: content[shown]!.subject,
            body: plainText(content, shown, input.kind),
          },
          warning: L(locale, "Rien n'est envoyé : la campagne est seulement enregistrée en brouillon.", "Nothing is sent: the campaign is only saved as a draft."),
        },
      };
    },
    execute: async (raw, { adminUserId, locale }) => {
      const input = raw as z.infer<typeof draftInput>;
      const content = toContent(input);
      if (!content) throw new Error("INVALID_CONTENT");
      const data = { name: input.name, category: input.category, kind: input.kind, audience: input.audience, content };
      let id = input.campaignId;
      if (id) await updateCampaign(id, data, adminUserId);
      else id = (await createCampaign(data, adminUserId)).id;
      return L(locale, `Brouillon enregistré : /${locale}/admin/campaigns/${id}`, `Draft saved: /${locale}/admin/campaigns/${id}`) + ` (campaignId ${id})`;
    },
  },
  {
    name: "prepare_campaign_schedule",
    description:
      "Prepare scheduling (when = 'YYYY-MM-DDTHH:mm' in Alberta time, at least a few minutes ahead) or immediate sending (when = 'now') of an existing DRAFT or SCHEDULED campaign. The card shows the audience size and date; the emails go out only after the admin confirms. Suggest they send themselves a test from the editor first.",
    inputSchema: {
      type: "object",
      properties: { campaignId: { type: "string" }, when: { type: "string", description: "'now' or 'YYYY-MM-DDTHH:mm' (Alberta time)." } },
      required: ["campaignId", "when"],
    },
    input: scheduleInput,
    permission: () => "SUPER_ADMIN",
    prepare: async (raw, { locale }) => {
      const input = raw as z.infer<typeof scheduleInput>;
      const campaign = await db.emailCampaign.findUnique({ where: { id: input.campaignId } });
      if (!campaign) return { ok: false, error: "CAMPAIGN_NOT_FOUND" };
      if (campaign.status !== "DRAFT" && campaign.status !== "SCHEDULED") return { ok: false, error: "CAMPAIGN_ALREADY_SENT" };
      const content = campaignContentOf(campaign.content);
      if (readyLocales(content).length === 0) return { ok: false, error: "EMPTY_EMAIL" };
      const at = input.when === "now" ? new Date() : albertaLocalToUtc(input.when);
      if (!at) return { ok: false, error: "INVALID_DATE" };
      if (input.when !== "now" && at.getTime() < Date.now() + 60_000) return { ok: false, error: "DATE_IN_THE_PAST" };
      const count = await countAudience(campaignAudienceOf(campaign.audience), campaign.kind);
      if (count.total === 0) return { ok: false, error: "EMPTY_AUDIENCE" };
      const shown = readyLocales(content)[0];
      return {
        ok: true,
        preview: {
          title: input.when === "now" ? L(locale, "Envoyer la campagne maintenant", "Send the campaign now") : L(locale, "Programmer la campagne", "Schedule the campaign"),
          lines: [
            { label: L(locale, "Campagne", "Campaign"), value: campaign.name },
            { label: L(locale, "Quand", "When"), value: input.when === "now" ? L(locale, "Tout de suite", "Right away") : `${whenFormat(locale, at)} (${L(locale, "heure de l'Alberta", "Alberta time")})` },
            { label: L(locale, "Audience", "Audience"), value: L(locale, `${count.total} destinataires (${count.fr} FR · ${count.en} EN)`, `${count.total} recipients (${count.fr} FR · ${count.en} EN)`) },
            { label: L(locale, "Objet", "Subject"), value: content[shown]!.subject },
          ],
          warning: L(locale, "Une fois parti, un courriel ne peut pas être rappelé. Une campagne programmée peut être déprogrammée jusqu'à son envoi.", "Once sent, an email cannot be recalled. A scheduled campaign can be unscheduled until it goes out."),
        },
      };
    },
    execute: async (raw, { adminUserId, locale }) => {
      const input = raw as z.infer<typeof scheduleInput>;
      const at = input.when === "now" ? new Date() : albertaLocalToUtc(input.when);
      if (!at) throw new Error("INVALID_DATE");
      const count = await scheduleCampaign(input.campaignId, at, await getAppBaseUrl(), adminUserId);
      if (input.when === "now") {
        after(async () => {
          await processDueCampaigns().catch((error) => console.error("[campaigns] immediate send failed", error instanceof Error ? error.message : String(error)));
        });
        return L(locale, `Envoi lancé vers ${count.total} destinataires.`, `Sending started to ${count.total} recipients.`);
      }
      return L(locale, `Campagne programmée pour ${count.total} destinataires, le ${whenFormat(locale, at)}.`, `Campaign scheduled for ${count.total} recipients on ${whenFormat(locale, at)}.`);
    },
  },
] as AdminAction[];
