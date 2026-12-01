import "server-only";
import { z } from "zod";
import type { SessionReportUnderstanding } from "@/generated/prisma/enums";
import { db } from "@/lib/db";
import { writeAuditLog } from "@/lib/audit";
import { notifyUser } from "@/lib/notify";
import { renderEmailShell } from "@/lib/email/emailShell";
import { getResendClient } from "@/lib/email/resendClient";
import { getEmailDeliveryMode, getEmailFromAddress } from "@/lib/email/emailDeliveryConfig";
import { site } from "@/content/site";

/**
 * SESSION-REPORT1 — a short report the tutor writes for the parent(s) after
 * each session with a learner linked to a parent account (an ACTIVE
 * ParentStudentRelationship). Self-managed learners with no guardian need
 * none. Sessions that actually took place count: COMPLETED, or INTERRUPTED
 * after it started.
 */

export const REPORT_SESSION_STATUSES = ["COMPLETED", "INTERRUPTED"] as const;
/** The reminder goes out this long after the session ended. */
const REMINDER_AFTER_MS = 2 * 60 * 60 * 1000;
/** Older sessions are no longer chased (and no longer listed as pending). */
const PENDING_WINDOW_MS = 14 * 24 * 60 * 60 * 1000;
/** Sessions that ended before the feature existed are never chased. */
const REPORTS_START = new Date("2026-11-30T00:00:00Z");

export class SessionReportError extends Error {
  constructor(public readonly code: "notFound" | "notTutor" | "notRequired" | "notEnded" | "alreadySubmitted") {
    super(code);
  }
}

export const sessionReportInputSchema = z.object({
  topics: z.string().trim().min(3).max(300),
  engagement: z.coerce.number().int().min(1).max(5),
  understanding: z.enum(["MASTERED", "PROGRESSING", "NEEDS_REVIEW"]),
  homeworkGiven: z.boolean(),
  homework: z.string().trim().max(1000).optional().default(""),
  summary: z.string().trim().min(20).max(4000),
  nextSteps: z.string().trim().max(1000).optional().default(""),
});
export type SessionReportInput = z.infer<typeof sessionReportInputSchema>;

async function activeGuardians(studentProfileId: string) {
  const relationships = await db.parentStudentRelationship.findMany({
    where: { studentProfileId, status: "ACTIVE" },
    select: { parentProfile: { select: { firstName: true, userId: true, preferredLanguage: true, user: { select: { email: true, preferredLocale: true, deactivatedAt: true } } } } },
  });
  return relationships
    .map((r) => r.parentProfile)
    .filter((p) => !p.user.deactivatedAt)
    .map((p) => ({ userId: p.userId, firstName: p.firstName, email: p.user.email, locale: (p.user.preferredLocale ?? p.preferredLanguage) === "fr" ? ("fr" as const) : ("en" as const) }));
}

/** Whether a report is expected for this booking, and its current state. */
export async function sessionReportState(bookingId: string) {
  const booking = await db.booking.findUnique({
    where: { id: bookingId },
    select: { id: true, studentProfileId: true, tutorProfileId: true, session: { select: { status: true, startedAt: true } } },
  });
  if (!booking) return null;
  const [report, guardianCount] = await Promise.all([
    db.sessionReport.findUnique({ where: { bookingId } }),
    db.parentStudentRelationship.count({ where: { studentProfileId: booking.studentProfileId, status: "ACTIVE" } }),
  ]);
  const status = booking.session?.status;
  const ended = status === "COMPLETED" || (status === "INTERRUPTED" && Boolean(booking.session?.startedAt));
  return { required: guardianCount > 0, ended: Boolean(ended), report };
}

export async function submitSessionReport(bookingId: string, tutorUserId: string, input: SessionReportInput, baseUrl: string) {
  const booking = await db.booking.findUnique({
    where: { id: bookingId },
    select: {
      id: true,
      startAt: true,
      timezone: true,
      studentProfileId: true,
      tutorProfileId: true,
      tutorProfile: { select: { userId: true, user: { select: { name: true } } } },
      studentProfile: { select: { firstName: true } },
      subject: { select: { slug: true } },
      session: { select: { status: true, startedAt: true } },
    },
  });
  if (!booking) throw new SessionReportError("notFound");
  if (booking.tutorProfile.userId !== tutorUserId) throw new SessionReportError("notTutor");
  const state = await sessionReportState(bookingId);
  if (!state?.required) throw new SessionReportError("notRequired");
  if (!state.ended) throw new SessionReportError("notEnded");
  if (state.report) throw new SessionReportError("alreadySubmitted");

  const report = await db.sessionReport.create({
    data: {
      bookingId,
      tutorProfileId: booking.tutorProfileId,
      studentProfileId: booking.studentProfileId,
      topics: input.topics,
      engagement: input.engagement,
      understanding: input.understanding as SessionReportUnderstanding,
      homework: input.homeworkGiven && input.homework ? input.homework : null,
      summary: input.summary,
      nextSteps: input.nextSteps || null,
    },
  });
  await writeAuditLog({ actorUserId: tutorUserId, action: "sessionReport.submitted", entityType: "Booking", entityId: bookingId });

  const guardians = await activeGuardians(booking.studentProfileId);
  const learner = booking.studentProfile.firstName;
  const tutorName = booking.tutorProfile.user.name ?? "";
  for (const guardian of guardians) {
    const fr = guardian.locale === "fr";
    await db.$transaction((tx) =>
      notifyUser(tx, {
        userId: guardian.userId,
        type: "SESSION_REPORT",
        title: fr ? `Compte rendu de la séance de ${learner}` : `${learner}'s session report`,
        body: fr ? `${tutorName} a rédigé le compte rendu de la séance.` : `${tutorName} wrote the session report.`,
        metadata: { bookingId },
        dedupeKey: `sessionReport:${bookingId}:${guardian.userId}`,
      })
    );
    await sendReportEmail({ guardian, learner, tutorName, report, booking, baseUrl }).catch((error) =>
      console.error("[session-report] email failed", error instanceof Error ? error.message : String(error))
    );
  }
  await db.sessionReport.update({ where: { id: report.id }, data: { guardiansNotifiedAt: new Date() } });
  return report;
}

const UNDERSTANDING_LABELS: Record<SessionReportUnderstanding, { fr: string; en: string }> = {
  MASTERED: { fr: "Notions acquises", en: "Understood well" },
  PROGRESSING: { fr: "En progrès", en: "Making progress" },
  NEEDS_REVIEW: { fr: "À revoir", en: "Needs review" },
};

async function deliver(message: { to: string; subject: string; html: string; text: string }) {
  if (getEmailDeliveryMode() !== "resend") {
    console.info(`[session-report] (console) email to ${message.to.replace(/^(.).*(@.*)$/, "$1***$2")}: ${message.subject}`);
    return;
  }
  const { error } = await getResendClient().emails.send({ from: getEmailFromAddress(), ...message });
  if (error) throw new Error(`delivery failed: ${error.name}`);
}

async function sendReportEmail(args: {
  guardian: { email: string; firstName: string; locale: "fr" | "en" };
  learner: string;
  tutorName: string;
  report: { topics: string; engagement: number; understanding: SessionReportUnderstanding; homework: string | null; summary: string; nextSteps: string | null };
  booking: { id: string; startAt: Date; timezone: string };
  baseUrl: string;
}) {
  const { guardian, learner, tutorName, report, booking } = args;
  const fr = guardian.locale === "fr";
  const date = new Intl.DateTimeFormat(fr ? "fr-CA" : "en-CA", { dateStyle: "long", timeStyle: "short", timeZone: booking.timezone }).format(booking.startAt);
  const subject = fr ? `Compte rendu de la séance de ${learner}` : `${learner}'s session report`;
  const url = `${args.baseUrl}/${guardian.locale}/session/${booking.id}`;
  const rows = [
    { label: fr ? "Séance" : "Session", value: `${date} — ${tutorName}` },
    { label: fr ? "Notions travaillées" : "Topics covered", value: report.topics },
    { label: fr ? "Participation" : "Engagement", value: `${report.engagement}/5` },
    { label: fr ? "Compréhension" : "Understanding", value: UNDERSTANDING_LABELS[report.understanding][guardian.locale] },
    { label: fr ? "Devoirs" : "Homework", value: report.homework ?? (fr ? "Aucun" : "None") },
    ...(report.nextSteps ? [{ label: fr ? "Prochaine étape" : "Next step", value: report.nextSteps }] : []),
  ];
  const intro = fr
    ? `Bonjour ${guardian.firstName}, voici le compte rendu de la séance de ${learner} rédigé par ${tutorName}.`
    : `Hello ${guardian.firstName}, here is ${learner}'s session report written by ${tutorName}.`;
  const paragraphs = [intro, ...report.summary.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)];
  const html = renderEmailShell({
    locale: guardian.locale,
    title: subject,
    heading: subject,
    bodyRows: paragraphs,
    rows,
    buttonLabel: fr ? "Voir la séance" : "View the session",
    buttonUrl: url,
    footer: fr ? "Vous recevez ce courriel parce que vous êtes le parent ou tuteur légal de cet élève sur FutureTutor." : "You are receiving this email because you are this learner's parent or guardian on FutureTutor.",
  });
  const text = [...paragraphs, "", ...rows.map((r) => `${r.label} : ${r.value}`), "", url].join("\n");
  await deliver({ to: guardian.email, subject, html, text });
}

/**
 * SESSION-REPORT2 — the report closes the session: the tutor's payout for a
 * session that took place with a parent-linked learner is held until the
 * report is submitted. No-shows (no session) and sessions that ended before
 * the feature existed are never held.
 */
export async function isPayoutHeldForSessionReport(bookingId: string): Promise<boolean> {
  const booking = await db.booking.findUnique({
    where: { id: bookingId },
    select: { studentProfileId: true, session: { select: { status: true, startedAt: true, completedAt: true, endedAt: true } } },
  });
  const session = booking?.session;
  if (!booking || !session) return false;
  const tookPlace = session.status === "COMPLETED" || (session.status === "INTERRUPTED" && Boolean(session.startedAt));
  if (!tookPlace) return false;
  const endedAt = session.completedAt ?? session.endedAt;
  if (!endedAt || endedAt < REPORTS_START) return false;
  const [guardians, report] = await Promise.all([
    db.parentStudentRelationship.count({ where: { studentProfileId: booking.studentProfileId, status: "ACTIVE" } }),
    db.sessionReport.count({ where: { bookingId } }),
  ]);
  return guardians > 0 && report === 0;
}

/** Sessions of this tutor that still need a report (most recent first). */
export async function pendingSessionReports(tutorProfileId: string, now = new Date()) {
  const since = new Date(Math.max(now.getTime() - PENDING_WINDOW_MS, REPORTS_START.getTime()));
  const bookings = await db.booking.findMany({
    where: {
      tutorProfileId,
      session: {
        OR: [
          { status: "COMPLETED", completedAt: { gte: since } },
          { status: "INTERRUPTED", startedAt: { not: null }, endedAt: { gte: since } },
        ],
      },
      studentProfile: { parentRelationships: { some: { status: "ACTIVE" } } },
    },
    select: { id: true, startAt: true, timezone: true, subject: { select: { slug: true } }, studentProfile: { select: { firstName: true } }, session: { select: { completedAt: true, endedAt: true } } },
    orderBy: { startAt: "desc" },
    take: 50,
  });
  if (bookings.length === 0) return [];
  const done = new Set((await db.sessionReport.findMany({ where: { bookingId: { in: bookings.map((b) => b.id) } }, select: { bookingId: true } })).map((r) => r.bookingId));
  return bookings
    .filter((b) => !done.has(b.id))
    .map((b) => ({
      bookingId: b.id,
      startAt: b.startAt,
      timezone: b.timezone,
      subjectSlug: b.subject.slug,
      learnerFirstName: b.studentProfile.firstName,
      endedAt: b.session?.completedAt ?? b.session?.endedAt ?? b.startAt,
    }));
}

/** Cron: one reminder email per late report (2 h after the session ended). */
export async function sendSessionReportReminders(now = new Date()) {
  const tutors = await db.tutorProfile.findMany({
    where: { applicationStatus: "APPROVED", bookings: { some: { session: { status: { in: [...REPORT_SESSION_STATUSES] } } } } },
    select: { id: true, user: { select: { email: true, name: true, preferredLocale: true, deactivatedAt: true } } },
  });
  let sent = 0;
  for (const tutor of tutors) {
    if (tutor.user.deactivatedAt) continue;
    const pending = (await pendingSessionReports(tutor.id, now)).filter((p) => now.getTime() - p.endedAt.getTime() >= REMINDER_AFTER_MS);
    if (pending.length === 0) continue;
    const already = new Set((await db.sessionReportReminder.findMany({ where: { bookingId: { in: pending.map((p) => p.bookingId) } }, select: { bookingId: true } })).map((r) => r.bookingId));
    const due = pending.filter((p) => !already.has(p.bookingId));
    if (due.length === 0) continue;
    // Claim first so a concurrent tick never sends twice.
    await db.sessionReportReminder.createMany({ data: due.map((p) => ({ bookingId: p.bookingId })), skipDuplicates: true });
    const fr = tutor.user.preferredLocale === "fr";
    const locale = fr ? "fr" : "en";
    const first = due[0];
    const subject = fr
      ? `Rappel : compte rendu de séance à remplir (${due.length})`
      : `Reminder: session report to complete (${due.length})`;
    const lines = due.map((p) => `${p.learnerFirstName} — ${new Intl.DateTimeFormat(fr ? "fr-CA" : "en-CA", { dateStyle: "medium", timeStyle: "short", timeZone: p.timezone }).format(p.startAt)}`);
    const body = fr
      ? ["Les parents attendent votre compte rendu de séance. Il clôture la séance : votre versement part dès qu'il est soumis. Deux minutes suffisent : notions travaillées, participation, compréhension, devoirs et un court résumé.", ...lines]
      : ["Parents are waiting for your session report. It closes the session: your payout leaves as soon as it is submitted. It takes two minutes: topics, engagement, understanding, homework and a short summary.", ...lines];
    const url = `${site.url}/${locale}/session/${first.bookingId}#session-report`;
    const html = renderEmailShell({
      locale,
      title: subject,
      heading: subject,
      bodyRows: body,
      rows: [],
      buttonLabel: fr ? "Remplir le compte rendu" : "Write the report",
      buttonUrl: url,
      footer: fr ? "FutureTutor — comptes rendus de séance" : "FutureTutor — session reports",
    });
    await deliver({ to: tutor.user.email, subject, html, text: [...body, "", url].join("\n") }).catch((error) =>
      console.error("[session-report] reminder failed", error instanceof Error ? error.message : String(error))
    );
    sent += due.length;
  }
  return { reminded: sent };
}
