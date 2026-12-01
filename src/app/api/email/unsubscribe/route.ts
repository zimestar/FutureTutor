import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { readPreferenceToken } from "@/lib/campaigns/preferenceToken.server";
import { setMarketingConsent } from "@/services/emailCampaigns";

/**
 * CAMPAIGNS1 — RFC 8058 one-click unsubscribe, called by the mail client
 * (Gmail "Unsubscribe" button) with a POST and no session. A GET (someone
 * pasting the link) goes to the preferences page instead of acting.
 */
export async function POST(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  const parsed = readPreferenceToken(token);
  if (!parsed) return NextResponse.json({ error: "Invalid link" }, { status: 400 });
  const user = await db.user.findUnique({ where: { id: parsed.userId }, select: { id: true } });
  if (!user) return NextResponse.json({ error: "Invalid link" }, { status: 400 });
  await setMarketingConsent(user.id, false, "one-click", parsed.campaignId);
  return NextResponse.json({ unsubscribed: true });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token") ?? "";
  return NextResponse.redirect(new URL(`/fr/email-preferences?token=${encodeURIComponent(token)}`, url.origin), 303);
}
