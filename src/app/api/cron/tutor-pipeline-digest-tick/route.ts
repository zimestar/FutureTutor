import { NextResponse } from "next/server";
import { isValidCronSecret } from "@/lib/cronAuth";
import { runTutorPipelineDigest } from "@/services/tutorPipelineDigest";
import { advanceReferrals } from "@/services/tutorReferrals";
import { advanceFamilyReferrals } from "@/services/familyReferrals";
import { sendDueTutorCeoWelcomeEmails } from "@/services/tutorCeoWelcome";

/**
 * TUTOR-PIPELINE1 — daily digest of tutor applications waiting for the team,
 * plus a retry of admin alert emails that failed earlier. Invoked by a
 * Railway cron service (same shared-secret pattern as the other
 * /api/cron/*-tick routes). Idempotent: at most one digest per UTC day.
 */
export async function POST(request: Request) {
  const secret = process.env.TUTOR_PIPELINE_DIGEST_CRON_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "TUTOR_PIPELINE_DIGEST_CRON_SECRET is not configured" }, { status: 500 });
  }
  if (!isValidCronSecret(request.headers.get("x-cron-secret"), secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await runTutorPipelineDigest();
  // REFERRAL1 — once a day: referred tutors approved / qualified (bonus due, team alerted).
  const referrals = await advanceReferrals().catch((error) => {
    console.error("[referrals] daily advance failed", error instanceof Error ? error.message : String(error));
    return null;
  });
  // FAMILY-REFERRAL1 — referred families whose first session is done: thank-you code to the referrer.
  const familyReferrals = await advanceFamilyReferrals().catch((error) => {
    console.error("[family-referrals] daily advance failed", error instanceof Error ? error.message : String(error));
    return null;
  });
  // TUTOR-WELCOME1 — the CEO's welcome letter, the morning after a tutor is approved.
  const ceoWelcome = await sendDueTutorCeoWelcomeEmails().catch((error) => {
    console.error("[tutor-ceo-welcome] daily run failed", error instanceof Error ? error.message : String(error));
    return null;
  });
  return NextResponse.json({ ...result, referrals, familyReferrals, ceoWelcome });
}
