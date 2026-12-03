import "server-only";
import { db } from "@/lib/db";
import { getEmailDeliveryMode, getEmailFromAddress } from "@/lib/email/emailDeliveryConfig";
import { getResendClient } from "@/lib/email/resendClient";
import { resolveBookingEmailBaseUrl } from "@/lib/email/resolveBookingEmailBaseUrl";
import { buildTutorCeoWelcomeEmailContent } from "@/lib/email/tutorCeoWelcomeEmailContent";
import { BOOKABLE_TUTOR_WHERE } from "@/lib/tutorBookability";

/**
 * TUTOR-WELCOME1 — the CEO's welcome letter, sent the morning after a tutor is
 * approved. Runs from the daily tutor-pipeline digest cron (14:00 UTC = 7:00 in
 * Edmonton). A tutor is due when:
 *  - they are APPROVED and bookable (not deactivated),
 *  - their APPLICATION_APPROVED event happened at least MIN_AGE ago (so an approval
 *    at 6:55 is not greeted at 7:00 — it waits for the next morning) and at most
 *    MAX_AGE ago (tutors approved before this feature existed are not written to),
 *  - the letter was never sent (TutorProfile.ceoWelcomeEmailSentAt is null).
 *
 * At most once per tutor: the row is claimed (sentAt set) before the provider call
 * and released (back to null) only if the call fails, so the next run retries it.
 *
 * Off unless TUTOR_CEO_WELCOME_EMAIL=on — the owner validates the letter first.
 */
const MIN_AGE_MS = 6 * 60 * 60 * 1000;
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const SENDER_NAME = "Hamed Orou Zime · FutureTutor";

export function tutorCeoWelcomeEnabled(): boolean {
  return process.env.TUTOR_CEO_WELCOME_EMAIL === "on";
}

/** "FutureTutor <hello@futuretutor.ca>" → "Hamed Orou Zime · FutureTutor <hello@futuretutor.ca>" */
export function ceoSenderAddress(from: string): string {
  const address = from.match(/<([^>]+)>/)?.[1] ?? from.trim();
  return `${SENDER_NAME} <${address}>`;
}

export interface TutorCeoWelcomeRunResult {
  enabled: boolean;
  due: number;
  sent: number;
  failed: number;
}

export async function sendDueTutorCeoWelcomeEmails(now: Date = new Date()): Promise<TutorCeoWelcomeRunResult> {
  if (!tutorCeoWelcomeEnabled()) return { enabled: false, due: 0, sent: 0, failed: 0 };

  const baseUrl = resolveBookingEmailBaseUrl();
  if (!baseUrl) throw new Error("TUTOR-WELCOME1: no valid https base URL for email links");

  const due = await db.tutorProfile.findMany({
    where: {
      ...BOOKABLE_TUTOR_WHERE,
      ceoWelcomeEmailSentAt: null,
      applicationNotifications: {
        some: {
          event: "APPLICATION_APPROVED",
          createdAt: { gte: new Date(now.getTime() - MAX_AGE_MS), lte: new Date(now.getTime() - MIN_AGE_MS) },
        },
      },
    },
    select: {
      id: true,
      slug: true,
      stripeConnectStatus: true,
      user: { select: { name: true, email: true, image: true, preferredLocale: true } },
      _count: { select: { availability: true } },
    },
  });

  let sent = 0;
  let failed = 0;
  for (const tutor of due) {
    if (!tutor.user.email) continue;
    const claim = await db.tutorProfile.updateMany({
      where: { id: tutor.id, ceoWelcomeEmailSentAt: null },
      data: { ceoWelcomeEmailSentAt: now },
    });
    if (claim.count === 0) continue;

    try {
      const mail = buildTutorCeoWelcomeEmailContent({
        locale: tutor.user.preferredLocale ?? "en",
        firstName: tutor.user.name?.trim().split(/\s+/)[0] ?? "",
        slug: tutor.slug,
        baseUrl,
        hasPhoto: Boolean(tutor.user.image),
        hasAvailability: tutor._count.availability > 0,
        payoutsReady: tutor.stripeConnectStatus === "ACTIVE" || tutor.stripeConnectStatus === "PENDING",
      });
      if (getEmailDeliveryMode() === "resend") {
        const replyTo = process.env.TUTOR_CEO_WELCOME_REPLY_TO;
        const { error } = await getResendClient().emails.send({
          from: ceoSenderAddress(getEmailFromAddress()),
          to: tutor.user.email,
          subject: mail.subject,
          html: mail.html,
          text: mail.text,
          ...(replyTo ? { replyTo } : {}),
        });
        if (error) throw new Error(`Resend refused the CEO welcome email: ${error.name}`);
      } else {
        console.log(`[tutor-ceo-welcome] DEV ONLY — would send "${mail.subject}" to tutor ${tutor.id}`);
      }
      sent += 1;
    } catch (error) {
      failed += 1;
      await db.tutorProfile.update({ where: { id: tutor.id }, data: { ceoWelcomeEmailSentAt: null } });
      console.error("[tutor-ceo-welcome] send failed", tutor.id, error instanceof Error ? error.message.slice(0, 300) : String(error));
    }
  }
  return { enabled: true, due: due.length, sent, failed };
}
