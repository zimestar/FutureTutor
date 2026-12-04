import "server-only";
import type { Prisma, PrismaClient } from "@/generated/prisma/client";
import type { ReviewStatus } from "@/generated/prisma/enums";
import { db } from "@/lib/db";
import { writeAuditLog } from "@/lib/audit";
import { resolveStudentCapabilities } from "@/services/studentAuthorization";

/**
 * RATINGS1 — families rate their tutor after a completed session (1–5 stars).
 *
 * - Who rates: whoever holds financial authority over the learner — the
 *   parent for a guardian-managed child, the student for a self-managed
 *   adult (same policy as paying for a session). A child's own login never
 *   rates. Authorship is recorded in the audit log.
 * - What is public: only the stars, and only once a tutor has at least
 *   PUBLIC_RATING_MIN_REVIEWS published ratings. The optional comment is
 *   read by the FutureTutor team only.
 * - TutorProfile.ratingAverage / reviewCount are recomputed from PUBLISHED
 *   reviews on every write, so hiding a review takes it out of the average.
 */
export { PUBLIC_RATING_MIN_REVIEWS, hasPublicRating } from "@/lib/ratings";
/** A session can be rated for this long after it ends. */
export const REVIEW_WINDOW_DAYS = 60;
export const REVIEW_COMMENT_MAX = 1000;

type Client = PrismaClient | Prisma.TransactionClient;

export class ReviewNotAllowedError extends Error {
  constructor(readonly reason: "not_found" | "not_completed" | "not_authorized" | "already_reviewed" | "window_closed" | "invalid_rating") {
    super(`Review not allowed: ${reason}`);
    this.name = "ReviewNotAllowedError";
  }
}

export type ReviewEligibility =
  | { ok: true; tutorProfileId: string; studentProfileId: string }
  | { ok: false; reason: ReviewNotAllowedError["reason"] };

export async function checkReviewEligibility(client: Client, actorUserId: string, bookingId: string, now: Date = new Date()): Promise<ReviewEligibility> {
  const booking = await client.booking.findUnique({
    where: { id: bookingId },
    select: { tutorProfileId: true, studentProfileId: true, endAt: true, session: { select: { status: true } }, review: { select: { id: true } } },
  });
  if (!booking) return { ok: false, reason: "not_found" };
  if (booking.session?.status !== "COMPLETED") return { ok: false, reason: "not_completed" };
  const capabilities = await resolveStudentCapabilities(client, actorUserId, booking.studentProfileId);
  if (!capabilities.canPayForStudent) return { ok: false, reason: "not_authorized" };
  if (booking.review) return { ok: false, reason: "already_reviewed" };
  if (now.getTime() - booking.endAt.getTime() > REVIEW_WINDOW_DAYS * 24 * 60 * 60 * 1000) return { ok: false, reason: "window_closed" };
  return { ok: true, tutorProfileId: booking.tutorProfileId, studentProfileId: booking.studentProfileId };
}

export async function recomputeTutorRating(client: Client, tutorProfileId: string) {
  const aggregate = await client.review.aggregate({
    where: { tutorProfileId, status: "PUBLISHED" },
    _avg: { rating: true },
    _count: { _all: true },
  });
  const reviewCount = aggregate._count._all;
  const ratingAverage = reviewCount > 0 ? Math.round((aggregate._avg.rating ?? 0) * 100) / 100 : 0;
  await client.tutorProfile.update({ where: { id: tutorProfileId }, data: { ratingAverage, reviewCount } });
  return { ratingAverage, reviewCount };
}

export async function submitTutorReview(input: { actorUserId: string; bookingId: string; rating: number; comment?: string | null }) {
  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) throw new ReviewNotAllowedError("invalid_rating");
  const comment = input.comment?.trim().slice(0, REVIEW_COMMENT_MAX) || null;

  return db.$transaction(
    async (tx) => {
      const eligibility = await checkReviewEligibility(tx, input.actorUserId, input.bookingId);
      if (!eligibility.ok) throw new ReviewNotAllowedError(eligibility.reason);
      const review = await tx.review.create({
        data: {
          bookingId: input.bookingId,
          studentProfileId: eligibility.studentProfileId,
          tutorProfileId: eligibility.tutorProfileId,
          rating: input.rating,
          comment,
        },
      });
      await recomputeTutorRating(tx, eligibility.tutorProfileId);
      await writeAuditLog(
        { actorUserId: input.actorUserId, action: "review.submitted", entityType: "Review", entityId: review.id, metadata: { bookingId: input.bookingId, tutorProfileId: eligibility.tutorProfileId, rating: input.rating, hasComment: Boolean(comment) } },
        tx,
      );
      return review;
    },
    { isolationLevel: "Serializable" },
  );
}

/** Admin moderation: hide (or re-publish) a review; the average follows. */
export async function setTutorReviewStatus(input: { adminUserId: string; reviewId: string; status: Extract<ReviewStatus, "PUBLISHED" | "HIDDEN"> }) {
  return db.$transaction(async (tx) => {
    const review = await tx.review.update({ where: { id: input.reviewId }, data: { status: input.status } });
    await recomputeTutorRating(tx, review.tutorProfileId);
    await writeAuditLog(
      { actorUserId: input.adminUserId, action: input.status === "HIDDEN" ? "review.hidden" : "review.published", entityType: "Review", entityId: review.id, metadata: { tutorProfileId: review.tutorProfileId } },
      tx,
    );
    return review;
  });
}

/** Completed sessions the actor can still rate (newest first). */
export async function listSessionsAwaitingReview(actorUserId: string, studentProfileIds: string[], now: Date = new Date()) {
  if (studentProfileIds.length === 0) return [];
  const since = new Date(now.getTime() - REVIEW_WINDOW_DAYS * 24 * 60 * 60 * 1000);
  const candidates = await db.booking.findMany({
    where: { studentProfileId: { in: studentProfileIds }, endAt: { gte: since, lte: now }, review: null, session: { status: "COMPLETED" } },
    select: { id: true, studentProfileId: true, startAt: true, timezone: true, subject: { select: { slug: true } }, tutorProfile: { select: { user: { select: { name: true } } } } },
    orderBy: { endAt: "desc" },
    take: 10,
  });
  const allowed = new Map<string, boolean>();
  const result = [];
  for (const booking of candidates) {
    if (!allowed.has(booking.studentProfileId)) {
      const capabilities = await resolveStudentCapabilities(db, actorUserId, booking.studentProfileId);
      allowed.set(booking.studentProfileId, capabilities.canPayForStudent);
    }
    if (allowed.get(booking.studentProfileId)) result.push(booking);
  }
  return result;
}

/** RATINGS1 — the rating email goes out this long after the session ends… */
export const REVIEW_REQUEST_DELAY_MS = 2 * 60 * 60 * 1000;
/** …and only for sessions that ended within this window (no stale asks). */
export const REVIEW_REQUEST_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

export interface ReviewRequestDeps {
  sendEmail?: (params: { to: string; subject: string; html: string; text: string }) => Promise<{ providerMessageId: string | null }>;
  baseUrl?: string;
  now?: Date;
  limit?: number;
}

/**
 * RATINGS1 — once per completed session and per person allowed to rate it
 * (active guardian of a managed child, or the self-managed student), an
 * in-app notification plus one email asking for stars. The in-app row's
 * unique dedupeKey is the claim: only the tick that creates it sends the
 * email, so repeated or overlapping ticks never send twice. Fail-safe: an
 * email failure is logged, never rethrown (the in-app ask stays).
 */
export async function sweepReviewRequests(deps: ReviewRequestDeps = {}) {
  const now = deps.now ?? new Date();
  const [{ resolveBookingEmailBaseUrl }, { buildReviewRequestEmailContent }, { createEmailTranslator, resolveEmailLocale }, { formatBookingTime }, { schedulePushDispatch }] =
    await Promise.all([
      import("@/lib/email/resolveBookingEmailBaseUrl"),
      import("@/lib/email/reviewRequestEmailContent"),
      import("@/lib/email/emailTranslation"),
      import("@/lib/utils"),
      import("@/lib/notify"),
    ]);
  const baseUrl = resolveBookingEmailBaseUrl(deps.baseUrl);
  if (!baseUrl) return { sent: 0, failed: 0 };
  const sendEmail = deps.sendEmail ?? (await import("@/lib/email/sendSessionNotificationEmail")).resolveSendSessionNotificationEmail();

  const candidates = await db.booking.findMany({
    where: {
      endAt: { gte: new Date(now.getTime() - REVIEW_REQUEST_WINDOW_MS), lte: new Date(now.getTime() - REVIEW_REQUEST_DELAY_MS) },
      review: null,
      session: { status: "COMPLETED" },
    },
    select: {
      id: true,
      startAt: true,
      timezone: true,
      studentProfileId: true,
      subject: { select: { slug: true } },
      tutorProfile: { select: { user: { select: { name: true } } } },
      studentProfile: {
        select: {
          firstName: true,
          userId: true,
          managementMode: true,
          parentRelationships: { where: { status: "ACTIVE" }, select: { parentProfile: { select: { userId: true } } } },
        },
      },
    },
    orderBy: { endAt: "asc" },
    take: deps.limit ?? 50,
  });

  let sent = 0;
  let failed = 0;
  for (const booking of candidates) {
    const student = booking.studentProfile;
    const possible =
      student.managementMode === "GUARDIAN_MANAGED"
        ? student.parentRelationships.map((r) => r.parentProfile.userId)
        : student.userId
          ? [student.userId]
          : [];

    for (const userId of new Set(possible)) {
      if (!(await resolveStudentCapabilities(db, userId, booking.studentProfileId)).canPayForStudent) continue;
      const user = await db.user.findUnique({ where: { id: userId }, select: { name: true, email: true, preferredLocale: true, deactivatedAt: true } });
      if (!user || user.deactivatedAt || !user.email) continue;

      const locale = resolveEmailLocale(user.preferredLocale);
      const tutorFirstName = booking.tutorProfile.user.name?.split(" ")[0] ?? "";
      const claimed = await db.notification.createMany({
        data: [
          {
            userId,
            type: "review.request",
            title: locale === "fr" ? `Comment s'est passée la séance avec ${tutorFirstName} ?` : `How was the session with ${tutorFirstName}?`,
            body: locale === "fr" ? "Donnez une note en étoiles : ça prend 10 secondes." : "Leave a star rating: it takes 10 seconds.",
            channel: "IN_APP",
            metadata: { bookingId: booking.id },
            dedupeKey: `review-request:${booking.id}:${userId}`,
          },
        ],
        skipDuplicates: true,
      });
      if (claimed.count === 0) continue;
      schedulePushDispatch();

      try {
        const content = buildReviewRequestEmailContent({
          locale,
          recipientFirstName: user.name?.split(" ")[0] ?? "",
          tutorFirstName,
          learnerFirstName: student.firstName,
          recipientIsLearner: student.userId === userId,
          subjectLabel: createEmailTranslator(locale, "subjects.items")(booking.subject.slug),
          whenLabel: formatBookingTime(booking.startAt, booking.timezone, locale),
          bookingId: booking.id,
          baseUrl,
        });
        await sendEmail({ to: user.email, ...content });
        sent += 1;
      } catch (error) {
        failed += 1;
        console.error("[reviews] request email failed", booking.id, error instanceof Error ? error.message : String(error));
      }
    }
  }
  return { sent, failed };
}
