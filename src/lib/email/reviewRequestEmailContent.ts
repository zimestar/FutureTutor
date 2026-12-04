import { createEmailTranslator, resolveEmailLocale } from "@/lib/email/emailTranslation";
import { escapeHtml } from "@/lib/email/emailShell";

/**
 * RATINGS1 — "How was the session?" email sent to the parent (or self-managed
 * student) a few hours after a completed session. Five star links open the
 * bookings page with that rating pre-selected; nothing is recorded until the
 * person confirms on the platform (a GET link never writes a rating).
 */
export interface ReviewRequestEmailContext {
  locale: string;
  recipientFirstName: string;
  tutorFirstName: string;
  learnerFirstName: string;
  /** True when the recipient is the learner themself (self-managed adult). */
  recipientIsLearner: boolean;
  subjectLabel: string;
  whenLabel: string;
  bookingId: string;
  baseUrl: string;
}

const FONT = "'Helvetica Neue',Helvetica,Arial,sans-serif";

export function reviewRequestRateUrl(baseUrl: string, locale: string, bookingId: string, stars?: number) {
  const query = new URLSearchParams({ rate: bookingId, ...(stars ? { stars: String(stars) } : {}) });
  return `${baseUrl}/${locale}/dashboard/bookings?${query.toString()}#rate-${encodeURIComponent(bookingId)}`;
}

export function buildReviewRequestEmailContent(ctx: ReviewRequestEmailContext) {
  const locale = resolveEmailLocale(ctx.locale);
  const t = createEmailTranslator(locale, "reviewRequestEmail");
  const e = escapeHtml;
  const name = ctx.recipientFirstName.trim();
  const tutor = ctx.tutorFirstName.trim();

  const subject = t("subject", { tutor });
  const greeting = name ? t("greeting", { name }) : t("greetingNoName");
  const intro = ctx.recipientIsLearner
    ? t("introSelf", { tutor, subject: ctx.subjectLabel })
    : t("introParent", { tutor, learner: ctx.learnerFirstName, subject: ctx.subjectLabel });
  const logoUrl = `${ctx.baseUrl}/brand/logo-horizontal-light.png`;

  const starCells = [1, 2, 3, 4, 5]
    .map(
      (n) =>
        `<td align="center" style="padding:0 4px;"><a href="${e(reviewRequestRateUrl(ctx.baseUrl, locale, ctx.bookingId, n))}" title="${e(t("starTitle", { count: n }))}" style="display:block;text-decoration:none;font-size:40px;line-height:44px;color:#FFC83D;">&#9733;</a><div style="font-family:${FONT};font-size:11px;color:#64748B;padding-top:2px;">${n}</div></td>`,
    )
    .join("");

  const html = `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="light" />
<title>${e(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F1EFEA;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${e(t("preheader"))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F1EFEA;">
<tr><td align="center" style="padding:32px 12px;">
  <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px;background-color:#FFFFFF;border-radius:20px;overflow:hidden;">
    <tr><td style="height:6px;line-height:6px;font-size:0;background-color:#FFC83D;">&nbsp;</td></tr>
    <tr><td style="padding:32px 40px 0 40px;"><img src="${e(logoUrl)}" width="150" alt="FutureTutor" style="display:block;width:150px;height:auto;border:0;" /></td></tr>
    <tr><td style="padding:28px 40px 4px 40px;">
      <h1 style="margin:0 0 18px 0;font-family:${FONT};font-size:26px;line-height:33px;font-weight:800;color:#0D1B2A;">${e(t("heading"))}</h1>
      <p style="margin:0 0 14px 0;font-family:${FONT};font-size:16px;line-height:25px;color:#0D1B2A;font-weight:600;">${e(greeting)}</p>
      <p style="margin:0 0 6px 0;font-family:${FONT};font-size:16px;line-height:25px;color:#334155;">${e(intro)}</p>
      <p style="margin:0 0 4px 0;font-family:${FONT};font-size:14px;line-height:22px;color:#64748B;">${e(ctx.subjectLabel)} · ${e(ctx.whenLabel)}</p>
    </td></tr>
    <tr><td align="center" style="padding:22px 40px 6px 40px;">
      <p style="margin:0 0 10px 0;font-family:${FONT};font-size:15px;font-weight:700;color:#0D1B2A;">${e(t("tapStar"))}</p>
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>${starCells}</tr></table>
    </td></tr>
    <tr><td style="padding:18px 40px 8px 40px;">
      <p style="margin:0;font-family:${FONT};font-size:14px;line-height:22px;color:#64748B;">${e(t("why", { tutor }))}</p>
    </td></tr>
    <tr><td align="center" style="padding:22px 40px 34px 40px;">
      <a href="${e(reviewRequestRateUrl(ctx.baseUrl, locale, ctx.bookingId))}" style="display:inline-block;background-color:#2563EB;color:#FFFFFF;font-family:${FONT};font-size:15px;font-weight:700;text-decoration:none;padding:13px 26px;border-radius:999px;">${e(t("cta"))}</a>
    </td></tr>
  </table>
  <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px;">
    <tr><td style="padding:18px 32px 0 32px;font-family:${FONT};font-size:12px;line-height:18px;color:#8A8F98;text-align:center;">${e(t("footer"))}</td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    t("heading"),
    "",
    greeting,
    "",
    intro,
    `${ctx.subjectLabel} · ${ctx.whenLabel}`,
    "",
    `${t("cta")}: ${reviewRequestRateUrl(ctx.baseUrl, locale, ctx.bookingId)}`,
    "",
    t("why", { tutor }),
    "",
    t("footer"),
  ].join("\n");

  return { subject, html, text };
}
