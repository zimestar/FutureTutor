import { createEmailTranslator, resolveEmailLocale } from "@/lib/email/emailTranslation";
import { escapeHtml } from "@/lib/email/emailShell";
import { tutorProfileUrl, tutorShareLinks } from "@/lib/tutorShare";

/**
 * TUTOR-WELCOME1 — the personal welcome letter from FutureTutor's CEO, sent the
 * morning after a tutor is approved. Hand-built, email-safe HTML (tables + inline
 * styles, 600 px) rather than the generic transactional shell: it is a letter, with
 * a signature, the tutor's own share card and one-tap share links. The checklist only
 * lists what this tutor has not done yet (photo, availability, payouts).
 */
export interface TutorCeoWelcomeEmailContext {
  locale: string;
  firstName: string;
  slug: string;
  /** Absolute origin used for every link and image (production: https://futuretutor.ca). */
  baseUrl: string;
  hasPhoto: boolean;
  hasAvailability: boolean;
  payoutsReady: boolean;
}

export interface TutorCeoWelcomeEmailContent {
  subject: string;
  html: string;
  text: string;
}

const FONT = "'Helvetica Neue',Helvetica,Arial,sans-serif";
/** Brand face where the mail client loads web fonts (Apple Mail, iOS), Helvetica elsewhere. */
const SIGN_FONT = "'Plus Jakarta Sans','Helvetica Neue',Helvetica,Arial,sans-serif";

export function buildTutorCeoWelcomeEmailContent(ctx: TutorCeoWelcomeEmailContext): TutorCeoWelcomeEmailContent {
  const locale = resolveEmailLocale(ctx.locale);
  const t = createEmailTranslator(locale, "tutorCeoWelcomeEmail");
  const name = ctx.firstName.trim() || (locale === "fr" ? "et bienvenue" : "there");
  const e = escapeHtml;

  const profileUrl = tutorProfileUrl(locale, ctx.slug, "email", ctx.baseUrl);
  const cleanProfileUrl = tutorProfileUrl(locale, ctx.slug, undefined, ctx.baseUrl);
  const cardUrl = `${ctx.baseUrl}/${locale}/tutors/${encodeURIComponent(ctx.slug)}/opengraph-image`;
  const logoUrl = `${ctx.baseUrl}/brand/logo-horizontal-light.png`;
  const ceoPhotoUrl = `${ctx.baseUrl}/brand/ceo-hamed.png`;
  const dashboardUrl = `${ctx.baseUrl}/${locale}/tutor/dashboard`;
  const share = tutorShareLinks(locale, ctx.slug, t("shareMessage"), ctx.baseUrl);

  const subject = t("subject", { name });
  const paragraphs = [t("p1"), t("p2"), t("p3"), t("p4")];

  const checklist: { text: string; href: string }[] = [];
  if (!ctx.hasPhoto) checklist.push({ text: t("itemPhoto"), href: `${ctx.baseUrl}/${locale}/tutor/profile` });
  if (!ctx.hasAvailability) checklist.push({ text: t("itemAvailability"), href: `${ctx.baseUrl}/${locale}/tutor/availability` });
  if (!ctx.payoutsReady) checklist.push({ text: t("itemPayouts"), href: `${ctx.baseUrl}/${locale}/tutor/payouts` });
  if (checklist.length > 0) checklist.push({ text: t("itemShare"), href: "#share" });

  const p = (text: string) =>
    `<p style="margin:0 0 18px 0;font-family:${FONT};font-size:16px;line-height:26px;color:#334155;">${e(text)}</p>`;

  const checklistHtml = checklist.length
    ? `<tr><td style="padding:8px 48px 8px 48px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:14px;">
          <tr><td style="padding:22px 24px 8px 24px;font-family:${FONT};font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#2563EB;">${e(t("checklistTitle"))}</td></tr>
          ${checklist
            .map(
              (item, i) => `<tr><td style="padding:6px 24px ${i === checklist.length - 1 ? 22 : 6}px 24px;">
                <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                  <td valign="top" style="padding-right:12px;"><div style="width:24px;height:24px;border-radius:12px;background-color:#2563EB;color:#FFFFFF;font-family:${FONT};font-size:13px;font-weight:700;line-height:24px;text-align:center;">${i + 1}</div></td>
                  <td style="font-family:${FONT};font-size:15px;line-height:23px;color:#0D1B2A;">${
                    item.href.startsWith("#") ? e(item.text) : `<a href="${e(item.href)}" style="color:#0D1B2A;text-decoration:underline;text-decoration-color:#93C5FD;">${e(item.text)}</a>`
                  }</td>
                </tr></table>
              </td></tr>`,
            )
            .join("")}
        </table>
      </td></tr>`
    : "";

  const shareButton = (href: string, label: string, color: string) =>
    `<td style="padding:4px;"><a href="${e(href)}" style="display:inline-block;background-color:${color};color:#FFFFFF;font-family:${FONT};font-size:14px;font-weight:700;text-decoration:none;padding:12px 18px;border-radius:999px;white-space:nowrap;">${e(label)}</a></td>`;

  const html = `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="light" />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700&amp;display=swap" rel="stylesheet" />
<title>${e(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F1EFEA;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${e(t("preheader"))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F1EFEA;">
<tr><td align="center" style="padding:32px 12px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background-color:#FFFFFF;border-radius:20px;overflow:hidden;">
    <tr><td style="height:6px;line-height:6px;font-size:0;background-color:#2563EB;background-image:linear-gradient(90deg,#2563EB 0%,#10B981 100%);">&nbsp;</td></tr>
    <tr><td style="padding:36px 48px 0 48px;">
      <img src="${e(logoUrl)}" width="160" alt="FutureTutor" style="display:block;width:160px;height:auto;border:0;" />
    </td></tr>
    <tr><td style="padding:32px 48px 8px 48px;">
      <p style="margin:0 0 10px 0;font-family:${FONT};font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#10B981;">${e(t("eyebrow"))}</p>
      <h1 style="margin:0 0 26px 0;font-family:${FONT};font-size:30px;line-height:37px;font-weight:800;letter-spacing:-0.02em;color:#0D1B2A;">${e(t("heading", { name }))}</h1>
      <p style="margin:0 0 18px 0;font-family:${FONT};font-size:16px;line-height:26px;color:#0D1B2A;font-weight:600;">${e(t("greeting", { name }))}</p>
      ${paragraphs.map(p).join("\n      ")}
    </td></tr>
    ${checklistHtml}
    <tr><td style="padding:22px 48px 8px 48px;">
      <p style="margin:0 0 4px 0;font-family:${FONT};font-size:16px;line-height:26px;color:#334155;">${e(t("closing"))}</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:20px;"><tr>
        <td valign="middle" style="padding-right:16px;"><img src="${e(ceoPhotoUrl)}" width="64" height="64" alt="${e(t("signatureName"))}" style="display:block;width:64px;height:64px;border:0;border-radius:32px;" /></td>
        <td valign="middle" style="border-left:2px solid #2563EB;padding-left:16px;">
          <div style="font-family:${SIGN_FONT};font-size:19px;font-weight:700;letter-spacing:-0.01em;color:#0D1B2A;line-height:25px;">${e(t("signatureName"))}</div>
          <div style="font-family:${FONT};font-size:14px;color:#64748B;line-height:21px;">${e(t("signatureTitle"))}</div>
        </td>
      </tr></table>
    </td></tr>

    <tr><td id="share" style="padding:36px 32px 0 32px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0D1B2A;border-radius:18px;">
        <tr><td style="padding:32px 28px 8px 28px;">
          <p style="margin:0 0 8px 0;font-family:${FONT};font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#34D399;">${e(t("shareEyebrow"))}</p>
          <h2 style="margin:0 0 12px 0;font-family:${FONT};font-size:24px;line-height:31px;font-weight:800;color:#FFFFFF;">${e(t("shareTitle"))}</h2>
          <p style="margin:0 0 22px 0;font-family:${FONT};font-size:15px;line-height:24px;color:#CBD5E1;">${e(t("shareBody"))}</p>
          <a href="${e(profileUrl)}"><img src="${e(cardUrl)}" width="488" alt="${e(t("cardAlt"))}" style="display:block;width:100%;max-width:488px;height:auto;border:1px solid #334155;border-radius:12px;" /></a>
        </td></tr>
        <tr><td align="center" style="padding:16px 24px 8px 24px;">
          <table role="presentation" cellpadding="0" cellspacing="0"><tr>
            ${shareButton(share.facebook, t("shareFacebook"), "#1877F2")}
            ${shareButton(share.whatsapp, t("shareWhatsapp"), "#1FA855")}
          </tr></table>
          <table role="presentation" cellpadding="0" cellspacing="0"><tr>
            ${shareButton(share.linkedin, t("shareLinkedin"), "#0A66C2")}
          </tr></table>
        </td></tr>
        <tr><td style="padding:12px 28px 30px 28px;font-family:${FONT};font-size:13px;line-height:20px;color:#94A3B8;text-align:center;">
          ${e(t("profileLinkLabel"))}<br /><a href="${e(profileUrl)}" style="color:#93C5FD;text-decoration:none;word-break:break-all;">${e(cleanProfileUrl.replace(/^https?:\/\//, ""))}</a>
        </td></tr>
      </table>
    </td></tr>

    <tr><td align="center" style="padding:32px 48px 36px 48px;">
      <a href="${e(dashboardUrl)}" style="display:inline-block;background-color:#2563EB;color:#FFFFFF;font-family:${FONT};font-size:16px;font-weight:700;text-decoration:none;padding:15px 30px;border-radius:999px;">${e(t("cta"))}</a>
    </td></tr>
  </table>
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">
    <tr><td style="padding:20px 32px 0 32px;font-family:${FONT};font-size:12px;line-height:18px;color:#8A8F98;text-align:center;">${e(t("footer"))}</td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    t("heading", { name }),
    "",
    t("greeting", { name }),
    "",
    ...paragraphs.flatMap((x) => [x, ""]),
    ...(checklist.length ? [t("checklistTitle"), ...checklist.map((c, i) => `${i + 1}. ${c.text}`), ""] : []),
    t("closing"),
    t("signatureName"),
    t("signatureTitle"),
    "",
    "—",
    t("shareTitle"),
    t("shareBody"),
    `${t("profileLinkLabel")}: ${profileUrl}`,
    `Facebook: ${share.facebook}`,
    `WhatsApp: ${share.whatsapp}`,
    `LinkedIn: ${share.linkedin}`,
    "",
    `${t("cta")}: ${dashboardUrl}`,
    "",
    t("footer"),
  ].join("\n");

  return { subject, html, text };
}
