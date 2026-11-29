"use server";

import { revalidatePath } from "next/cache";
import { getLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rateLimit";
import { requireSuperAdmin } from "@/services/adminPermissions";
import { inviteColleague, payReferralBonus, type InviteResult, type PayBonusResult } from "@/services/tutorReferrals";
import { resolveBookingEmailBaseUrl } from "@/lib/email/resolveBookingEmailBaseUrl";

/** REFERRAL1 — an approved tutor invites a colleague (from the tutor dashboard). */
export type InviteColleagueState = (InviteResult & { email?: string }) | undefined;

export async function inviteColleagueAction(_state: InviteColleagueState, formData: FormData): Promise<InviteColleagueState> {
  const session = await auth();
  if (!session?.user || session.user.role !== "TUTOR") return { ok: false, error: "notApproved" };
  const limit = await checkRateLimit(`tutorReferralInvite:${session.user.id}`, { windowMs: 60 * 60_000, max: 10 });
  if (!limit.allowed) return { ok: false, error: "limit" };
  const email = String(formData.get("email") ?? "");
  const locale = (await getLocale()) === "en" ? "en" : "fr";
  const result = await inviteColleague({ referrerUserId: session.user.id, rawEmail: email, locale, baseUrl: resolveBookingEmailBaseUrl() ?? "https://futuretutor.ca" });
  if (result.ok) revalidatePath("/[locale]/tutor/dashboard", "page");
  return { ...result, email: result.ok ? email.trim().toLowerCase() : undefined };
}

/** REFERRAL1 — the super administrator pays a qualified referral bonus (one click, never automatic). */
export async function payReferralBonusAction(referralId: string): Promise<PayBonusResult> {
  let admin;
  try {
    admin = await requireSuperAdmin(await auth());
  } catch {
    return { ok: false, error: "notFound" };
  }
  const result = await payReferralBonus(admin.id, referralId);
  revalidatePath("/[locale]/admin/referrals", "page");
  return result;
}
