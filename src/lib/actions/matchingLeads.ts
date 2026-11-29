"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { getLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { checkActionRateLimit, getClientIp, RATE_LIMITS } from "@/lib/rateLimit";
import { requireAdminPermission } from "@/services/adminPermissions";
import { createDirectoryMatchingLead, updateMatchingLead } from "@/services/matchingLeads";
import { sendMatchingLeadConfirmationEmail } from "@/lib/email/matchingLeadConfirmationEmail";
import { resolveBookingEmailBaseUrl } from "@/lib/email/resolveBookingEmailBaseUrl";

export type MatchingLeadActionState = { error?: "invalid" | "rateLimited"; field?: string; sent?: boolean } | undefined;

function text(formData: FormData, key: string): string | undefined {
  const value = formData.get(key);
  return typeof value === "string" ? value : undefined;
}

/** MATCHING-LEADS1 — public "I can't find a tutor" form (account optional). */
export async function submitMatchingLeadAction(_prev: MatchingLeadActionState, formData: FormData): Promise<MatchingLeadActionState> {
  // Honeypot: a hidden field only bots fill. Pretend success, store nothing.
  if ((text(formData, "website") ?? "").trim() !== "") return { sent: true };

  const email = (text(formData, "contactEmail") ?? "").trim().toLowerCase();
  const rateLimit = await checkActionRateLimit({
    action: "matchingLead",
    identifier: email || null,
    ip: getClientIp(await headers()),
    identifierLimit: RATE_LIMITS.matchingLeadByEmail,
    ipLimit: RATE_LIMITS.matchingLeadByIp,
  });
  if (!rateLimit.allowed) return { error: "rateLimited" };

  const session = await auth();
  const locale = await getLocale();
  const level = text(formData, "levelSlug");
  const result = await createDirectoryMatchingLead(
    {
      requesterRole: (text(formData, "requesterRole") ?? "") as "PARENT",
      contactName: text(formData, "contactName") ?? "",
      contactEmail: email,
      contactPhone: text(formData, "contactPhone"),
      studentName: text(formData, "studentName"),
      subjectSlug: text(formData, "subjectSlug"),
      subjectText: text(formData, "subjectText"),
      levelSlug: level ? (level as "elementary") : undefined,
      tutoringMode: (text(formData, "tutoringMode") ?? "") as "ONLINE",
      city: text(formData, "city"),
      availability: text(formData, "availability"),
      message: text(formData, "message"),
      consent: (formData.get("consent") === "on") as true,
    },
    { userId: session?.user?.id ?? null, locale }
  );
  if (!result.ok) return { error: "invalid", field: result.field };

  await sendMatchingLeadConfirmationEmail({
    to: result.contactEmail,
    locale: result.locale,
    name: (text(formData, "contactName") ?? "").trim(),
    baseUrl: resolveBookingEmailBaseUrl(),
  });
  return { sent: true };
}

/** MATCHING-LEADS1 — status / note / assigned tutor, from the admin detail page. */
export async function updateMatchingLeadAction(leadId: string, formData: FormData) {
  const admin = await requireAdminPermission(await auth(), "ADMIN_QUICKMATCH_MANAGE");
  await updateMatchingLead(admin.id, leadId, {
    status: text(formData, "status") ?? "",
    adminNote: text(formData, "adminNote") ?? "",
    assignedTutorName: text(formData, "assignedTutorName") ?? "",
  });
  revalidatePath(`/admin/matching-leads/${leadId}`);
  revalidatePath("/admin/matching-leads");
}
