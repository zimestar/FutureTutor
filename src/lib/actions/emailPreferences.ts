"use server";

import { db } from "@/lib/db";
import { readPreferenceToken } from "@/lib/campaigns/preferenceToken.server";
import { setMarketingConsent } from "@/services/emailCampaigns";

/** CAMPAIGNS1 — the login-free preferences page (signed link from every campaign email). */
export type EmailPreferenceState = { ok?: boolean; subscribed?: boolean; error?: string } | undefined;

export async function updateEmailPreferenceAction(_prev: EmailPreferenceState, formData: FormData): Promise<EmailPreferenceState> {
  const token = formData.get("token");
  const parsed = readPreferenceToken(typeof token === "string" ? token : null);
  if (!parsed) return { error: "invalidLink" };
  const user = await db.user.findUnique({ where: { id: parsed.userId }, select: { id: true } });
  if (!user) return { error: "invalidLink" };
  const subscribed = formData.get("subscribed") === "true";
  await setMarketingConsent(user.id, subscribed, "preferences-page", subscribed ? null : parsed.campaignId);
  return { ok: true, subscribed };
}
