import "server-only";
import { createEmailTranslator, resolveEmailLocale } from "@/lib/email/emailTranslation";
import { renderEmailShell } from "@/lib/email/emailShell";
import { resolveSendAdminAlertEmail } from "@/lib/email/sendAdminAlertEmail";

/**
 * MATCHING-LEADS1 — "we received your request" email to the family that used
 * the "I can't find a tutor" form. Same generic transport as the admin
 * alerts (Resend in production, console log elsewhere). Best effort: a
 * provider failure never fails the form — the team was already alerted.
 */
export function buildMatchingLeadConfirmationEmail(params: { locale: string; name: string; baseUrl: string }) {
  const locale = resolveEmailLocale(params.locale);
  const t = createEmailTranslator(locale, "matchingLeadEmail");
  const subject = t("subject");
  const heading = t("heading", { name: params.name });
  const body = [t("intro"), t("next"), t("noAction")];
  const buttonUrl = `${params.baseUrl}/${locale}/find-tutors`;
  const html = renderEmailShell({
    locale,
    title: subject,
    heading,
    bodyRows: body,
    rows: [],
    buttonLabel: t("cta"),
    buttonUrl,
    footer: t("footer"),
  });
  const text = [heading, "", ...body, "", `${t("cta")}: ${buttonUrl}`, "", t("footer")].join("\n");
  return { subject, html, text };
}

export async function sendMatchingLeadConfirmationEmail(params: { to: string; locale: string; name: string; baseUrl: string | null }): Promise<void> {
  if (!params.baseUrl) return;
  try {
    const content = buildMatchingLeadConfirmationEmail({ locale: params.locale, name: params.name, baseUrl: params.baseUrl });
    await resolveSendAdminAlertEmail()({ to: params.to, ...content });
  } catch (error) {
    console.error("[matchingLeads] confirmation email failed", error instanceof Error ? error.message : String(error));
  }
}
