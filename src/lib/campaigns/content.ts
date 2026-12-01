import { z } from "zod";

/**
 * CAMPAIGNS1 — campaign content: a stack of blocks per language, rendered to
 * one inline-styled HTML email. Pure (no server imports): the editor preview
 * and the sender produce exactly the same HTML.
 *
 * Text blocks accept a tiny, safe syntax: **bold**, [label](https://link),
 * line breaks, and {{prenom}} / {{firstName}} for the recipient's first name.
 * Everything else is escaped. Links and images must be https (or mailto:).
 */

export const CAMPAIGN_LOCALES = ["fr", "en"] as const;
export type CampaignLocale = (typeof CAMPAIGN_LOCALES)[number];

const httpsUrl = z
  .string()
  .trim()
  .max(2000)
  .refine((value) => /^https:\/\/[^\s"'<>]+$/i.test(value), "https");
const linkUrl = z
  .string()
  .trim()
  .max(2000)
  .refine((value) => /^(https:\/\/|mailto:)[^\s"'<>]+$/i.test(value), "link");

export const campaignBlockSchema = z.discriminatedUnion("type", [
  z.object({ id: z.string().max(40), type: z.literal("heading"), text: z.string().max(200) }),
  z.object({ id: z.string().max(40), type: z.literal("text"), text: z.string().max(5000) }),
  z.object({
    id: z.string().max(40),
    type: z.literal("image"),
    url: z.union([httpsUrl, z.literal("")]),
    alt: z.string().max(200),
    href: z.union([linkUrl, z.literal("")]).optional(),
  }),
  z.object({ id: z.string().max(40), type: z.literal("button"), label: z.string().max(80), url: z.union([linkUrl, z.literal("")]) }),
  z.object({ id: z.string().max(40), type: z.literal("divider") }),
]);
export type CampaignBlock = z.infer<typeof campaignBlockSchema>;
export type CampaignBlockType = CampaignBlock["type"];

export const campaignVersionSchema = z.object({
  subject: z.string().max(200),
  preheader: z.string().max(200),
  blocks: z.array(campaignBlockSchema).max(60),
});
export type CampaignVersion = z.infer<typeof campaignVersionSchema>;

export const campaignContentSchema = z.object({
  fr: campaignVersionSchema.optional(),
  en: campaignVersionSchema.optional(),
});
export type CampaignContent = z.infer<typeof campaignContentSchema>;

export function emptyVersion(): CampaignVersion {
  return { subject: "", preheader: "", blocks: [] };
}

/** A language version is sendable when it has a subject and at least one block with content. */
export function isVersionReady(version: CampaignVersion | undefined): version is CampaignVersion {
  if (!version || !version.subject.trim()) return false;
  return version.blocks.some((block) => {
    switch (block.type) {
      case "heading":
      case "text":
        return block.text.trim().length > 0;
      case "image":
        return block.url.length > 0;
      case "button":
        return block.label.trim().length > 0 && block.url.length > 0;
      default:
        return false;
    }
  });
}

/** The versions a campaign can actually send (an empty language falls back to the other). */
export function readyLocales(content: CampaignContent): CampaignLocale[] {
  return CAMPAIGN_LOCALES.filter((locale) => isVersionReady(content[locale]));
}

export function versionFor(content: CampaignContent, locale: string): { locale: CampaignLocale; version: CampaignVersion } | null {
  const ready = readyLocales(content);
  if (ready.length === 0) return null;
  const wanted: CampaignLocale = locale === "fr" ? "fr" : "en";
  const chosen = ready.includes(wanted) ? wanted : ready[0];
  return { locale: chosen, version: content[chosen]! };
}

// --- Rendering -------------------------------------------------------------

export interface CampaignFooter {
  /** Why the person receives this email. */
  reason: string;
  /** Sender identification required by CASL. */
  address: string;
  /** One-click unsubscribe (marketing) or preferences page (service). */
  manageLabel: string;
  manageUrl: string;
}

export interface RenderInput {
  locale: CampaignLocale;
  version: CampaignVersion;
  firstName: string | null;
  footer: CampaignFooter;
}

const BRAND = {
  navy: "#0b1f3a",
  blue: "#2563eb",
  text: "#1f2937",
  muted: "#6b7280",
  border: "#e5e7eb",
  page: "#f3f5f9",
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Replaces {{prenom}} / {{firstName}}. Without a first name the token and the
 * space before it disappear ("Bonjour {{prenom}}," → "Bonjour,"); nothing
 * else is touched (French spacing before ? ! : stays as written).
 */
export function personalize(text: string, firstName: string | null, _locale?: CampaignLocale): string {
  const name = firstName?.trim();
  const token = /\{\{\s*(?:prenom|prénom|firstName|firstname)\s*\}\}/g;
  return name ? text.replace(token, name) : text.replace(/[ \t]*\{\{\s*(?:prenom|prénom|firstName|firstname)\s*\}\}/g, "");
}

/** Escapes, then applies **bold**, [label](url) and line breaks. */
export function inlineMarkup(text: string): string {
  let html = escapeHtml(text);
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\[([^\]]+)\]\(((?:https:\/\/|mailto:)[^\s)"'<>]+)\)/g, (_m, label: string, url: string) =>
    `<a href="${url}" style="color:${BRAND.blue};text-decoration:underline;">${label}</a>`
  );
  return html.replace(/\r?\n/g, "<br />");
}

function plainMarkup(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1 ($2)");
}

function renderBlock(block: CampaignBlock, firstName: string | null, locale: CampaignLocale): string {
  switch (block.type) {
    case "heading":
      if (!block.text.trim()) return "";
      return `<tr><td style="padding:8px 32px 4px 32px;font-size:22px;line-height:30px;font-weight:700;color:${BRAND.navy};">${inlineMarkup(personalize(block.text, firstName, locale))}</td></tr>`;
    case "text":
      if (!block.text.trim()) return "";
      return block.text
        .split(/\n{2,}/)
        .map((paragraph) => `<tr><td style="padding:6px 32px;font-size:15px;line-height:24px;color:${BRAND.text};">${inlineMarkup(personalize(paragraph, firstName, locale))}</td></tr>`)
        .join("");
    case "image": {
      if (!block.url) return "";
      const img = `<img src="${escapeHtml(block.url)}" alt="${escapeHtml(block.alt)}" width="536" style="display:block;width:100%;max-width:536px;height:auto;border:0;border-radius:12px;" />`;
      const inner = block.href ? `<a href="${escapeHtml(block.href)}" style="text-decoration:none;">${img}</a>` : img;
      return `<tr><td style="padding:12px 32px;">${inner}</td></tr>`;
    }
    case "button":
      if (!block.label.trim() || !block.url) return "";
      return `<tr><td align="center" style="padding:16px 32px;"><a href="${escapeHtml(block.url)}" style="display:inline-block;background-color:${BRAND.blue};color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;padding:14px 28px;border-radius:10px;">${escapeHtml(personalize(block.label, firstName, locale))}</a></td></tr>`;
    case "divider":
      return `<tr><td style="padding:12px 32px;"><div style="border-top:1px solid ${BRAND.border};height:1px;line-height:1px;font-size:1px;">&nbsp;</div></td></tr>`;
  }
}

export function renderCampaignHtml({ locale, version, firstName, footer }: RenderInput): string {
  const subject = personalize(version.subject, firstName, locale);
  const preheader = personalize(version.preheader, firstName, locale);
  const blocks = version.blocks.map((block) => renderBlock(block, firstName, locale)).join("");
  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="light" />
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:${BRAND.page};font-family:Arial,Helvetica,sans-serif;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${BRAND.page};padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;">
<tr><td style="background-color:${BRAND.navy};padding:20px 32px;font-size:20px;font-weight:700;color:#ffffff;letter-spacing:0.2px;">Future<span style="color:#7fb2ff;">Tutor</span></td></tr>
<tr><td style="height:16px;line-height:16px;font-size:1px;">&nbsp;</td></tr>
${blocks}
<tr><td style="height:24px;line-height:24px;font-size:1px;">&nbsp;</td></tr>
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
<tr><td style="padding:20px 32px;font-size:12px;line-height:18px;color:${BRAND.muted};text-align:center;">
${escapeHtml(footer.reason)}<br />
${escapeHtml(footer.address)}<br />
<a href="${escapeHtml(footer.manageUrl)}" style="color:${BRAND.muted};text-decoration:underline;">${escapeHtml(footer.manageLabel)}</a>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

export function renderCampaignText({ locale, version, firstName, footer }: RenderInput): string {
  const lines: string[] = [];
  for (const block of version.blocks) {
    if (block.type === "heading" && block.text.trim()) lines.push(personalize(block.text, firstName, locale).toUpperCase(), "");
    if (block.type === "text" && block.text.trim()) lines.push(plainMarkup(personalize(block.text, firstName, locale)), "");
    if (block.type === "button" && block.label.trim() && block.url) lines.push(`${personalize(block.label, firstName, locale)} : ${block.url}`, "");
    if (block.type === "image" && block.url && block.href) lines.push(`${block.alt || block.href} : ${block.href}`, "");
    if (block.type === "divider") lines.push("—", "");
  }
  lines.push("--", footer.reason, footer.address, `${footer.manageLabel} : ${footer.manageUrl}`);
  return lines.join("\n");
}

export function renderSubject(version: CampaignVersion, firstName: string | null, locale: CampaignLocale): string {
  return personalize(version.subject, firstName, locale);
}

// --- Footer copy ------------------------------------------------------------

export const SENDER_ADDRESS = "FutureTutor · 8830 62 Avenue NW, Edmonton (Alberta) T6E 0C8 · Canada";

export function campaignFooter(kind: "SERVICE" | "MARKETING", locale: CampaignLocale, manageUrl: string): CampaignFooter {
  const fr = locale === "fr";
  if (kind === "MARKETING") {
    return {
      reason: fr
        ? "Vous recevez ce courriel parce que vous avez accepté de recevoir les nouvelles de FutureTutor."
        : "You are receiving this email because you agreed to receive news from FutureTutor.",
      address: SENDER_ADDRESS,
      manageLabel: fr ? "Se désabonner" : "Unsubscribe",
      manageUrl,
    };
  }
  return {
    reason: fr
      ? "Vous recevez ce courriel parce que vous avez un compte sur FutureTutor."
      : "You are receiving this email because you have a FutureTutor account.",
    address: SENDER_ADDRESS,
    manageLabel: fr ? "Gérer mes préférences de courriel" : "Manage my email preferences",
    manageUrl,
  };
}
