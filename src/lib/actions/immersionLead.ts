"use server";

import { headers } from "next/headers";
import { getLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { checkActionRateLimit, getClientIp, RATE_LIMITS } from "@/lib/rateLimit";
import { createDirectoryMatchingLead } from "@/services/matchingLeads";
import { sendMatchingLeadConfirmationEmail } from "@/lib/email/matchingLeadConfirmationEmail";
import { resolveBookingEmailBaseUrl } from "@/lib/email/resolveBookingEmailBaseUrl";
import { IMMERSION_CAMPAIGN, IMMERSION_NEEDS, IMMERSION_SUBJECTS, IMMERSION_GRADES, cleanUtm } from "@/lib/immersionCampaign";

export type ImmersionLeadState = { error?: "invalid" | "rateLimited"; field?: string; sent?: boolean } | undefined;

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/**
 * IMMERSION1 — the short form on /immersion. Same pipeline as the "find me a
 * tutor" form (MatchingLead + admin alert + confirmation email), tagged with
 * the campaign and the visitor's UTM source for the marketing report.
 */
export async function submitImmersionLeadAction(_prev: ImmersionLeadState, formData: FormData): Promise<ImmersionLeadState> {
  if (text(formData, "website") !== "") return { sent: true }; // honeypot

  const email = text(formData, "contactEmail").toLowerCase();
  const rateLimit = await checkActionRateLimit({
    action: "matchingLead",
    identifier: email || null,
    ip: getClientIp(await headers()),
    identifierLimit: RATE_LIMITS.matchingLeadByEmail,
    ipLimit: RATE_LIMITS.matchingLeadByIp,
  });
  if (!rateLimit.allowed) return { error: "rateLimited" };

  const need = text(formData, "need");
  const subject = text(formData, "subject");
  const grade = text(formData, "grade");
  if (!(IMMERSION_NEEDS as readonly string[]).includes(need)) return { error: "invalid", field: "need" };
  if (!(IMMERSION_SUBJECTS as readonly string[]).includes(subject)) return { error: "invalid", field: "subject" };
  const gradeInfo = IMMERSION_GRADES.find((g) => g.value === grade);
  if (!gradeInfo) return { error: "invalid", field: "grade" };

  const mode = text(formData, "tutoringMode") === "BOTH" ? "BOTH" : "ONLINE";
  const locale = await getLocale();
  const fr = locale === "fr";
  const needLabel = { homework: fr ? "Devoirs en immersion française" : "French immersion homework", exams: fr ? "Préparation aux examens de janvier" : "January exam prep", both: fr ? "Devoirs + examens de janvier" : "Homework + January exams" }[need as (typeof IMMERSION_NEEDS)[number]];
  const subjectLabel = { french: fr ? "Français" : "French", math: fr ? "Maths (en français)" : "Math (in French)", science: fr ? "Sciences (en français)" : "Science (in French)", social: fr ? "Études sociales (en français)" : "Social studies (in French)", several: fr ? "Plusieurs matières" : "Several subjects" }[subject as (typeof IMMERSION_SUBJECTS)[number]];

  const session = await auth();
  const result = await createDirectoryMatchingLead(
    {
      requesterRole: text(formData, "requesterRole") === "STUDENT" ? "STUDENT" : "PARENT",
      contactName: text(formData, "contactName"),
      contactEmail: email,
      contactPhone: text(formData, "contactPhone") || undefined,
      subjectSlug: subject === "french" ? "french" : subject === "math" ? "math" : subject === "science" ? "science" : undefined,
      subjectText: `${needLabel} · ${subjectLabel} · ${fr ? gradeInfo.fr : gradeInfo.en}`,
      levelSlug: gradeInfo.level,
      tutoringMode: mode,
      city: mode === "ONLINE" ? undefined : "Edmonton",
      message: text(formData, "message") || undefined,
      consent: (formData.get("consent") === "on") as true,
    },
    {
      userId: session?.user?.id ?? null,
      locale,
      campaign: {
        name: IMMERSION_CAMPAIGN,
        utmSource: cleanUtm(text(formData, "utm_source")),
        utmMedium: cleanUtm(text(formData, "utm_medium")),
        utmCampaign: cleanUtm(text(formData, "utm_campaign")),
      },
    }
  );
  if (!result.ok) return { error: "invalid", field: result.field };

  await sendMatchingLeadConfirmationEmail({
    to: result.contactEmail,
    locale: result.locale,
    name: text(formData, "contactName"),
    baseUrl: resolveBookingEmailBaseUrl(),
  });
  return { sent: true };
}
