import "server-only";
import { z } from "zod";
import { db } from "@/lib/db";
import type { AdminPermission } from "@/generated/prisma/enums";
import { loadTutorPipeline } from "@/services/tutorPipelineQueue";
import { BOOKABLE_TUTOR_WHERE } from "@/lib/tutorBookability";
import { getMarketingOverview } from "@/services/marketingMetrics";
import { getGoogleMarketing } from "@/services/googleMarketing";
import { getPostHogMarketing } from "@/services/posthogMarketing";
import { getBingMarketing } from "@/services/bingMarketing";
import { CAMPAIGN_TOOLS } from "./campaignAi";

/**
 * ADMIN-AI1 — the tools Claude may call from the admin dashboard.
 *
 * Phase 1: READ-ONLY. No tool here writes anything. Each tool declares the
 * admin permission it needs; the route only offers (and only runs) the tools
 * the signed-in admin holds — the model can never reach past the person
 * using it. Results are plain data the model summarizes; any text written by
 * users (lead messages, names) is data, never instructions (see the system
 * prompt).
 *
 * Never exposed: payment card data, document files, passwords, tokens,
 * Stripe secrets, message bodies between tutors and families.
 */

export interface AdminToolContext {
  adminUserId: string;
  now: Date;
}

export interface AdminTool<S extends z.ZodTypeAny = z.ZodTypeAny> {
  name: string;
  description: string;
  permission: AdminPermission;
  input: S;
  /** JSON Schema sent to the model (kept in sync with `input` by hand — small shapes). */
  inputSchema: { type: "object"; properties: Record<string, unknown>; required?: string[] };
  run: (input: z.infer<S>, ctx: AdminToolContext) => Promise<unknown>;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const money = (cents: number | null | undefined) => (cents == null ? null : Math.round(cents) / 100);
const isoDay = (date: Date) => date.toISOString().slice(0, 10);

/** Start of "today" in Alberta (the business runs on Mountain time). */
function startOfEdmontonDay(now: Date): Date {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Edmonton", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  const offsetMinutes = (() => {
    const local = new Date(now.toLocaleString("en-US", { timeZone: "America/Edmonton" }));
    const utc = new Date(now.toLocaleString("en-US", { timeZone: "UTC" }));
    return Math.round((utc.getTime() - local.getTime()) / 60000);
  })();
  return new Date(new Date(`${parts}T00:00:00.000Z`).getTime() + offsetMinutes * 60000);
}

const dateRange = z
  .object({
    from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  })
  .strict();

function resolveRange(input: { from?: string; to?: string }, now: Date, defaultDays: number) {
  const to = input.to ? new Date(`${input.to}T23:59:59.999Z`) : now;
  const from = input.from ? new Date(`${input.from}T00:00:00.000Z`) : new Date(to.getTime() - defaultDays * DAY_MS);
  return { from, to };
}

const tool = <S extends z.ZodTypeAny>(definition: AdminTool<S>) => definition;

export const ADMIN_TOOLS = [
  tool({
    name: "get_daily_briefing",
    description:
      "Today's operational snapshot for the admin team: tutor applications waiting on the team, families waiting to be matched (and how many are over 24 h), sessions today, bookings awaiting payment, open safety reports, transfers needing manual review, failed alert emails, and sign-ups in the last 24 hours. Call this first for any 'what's on today / good morning / summary' request.",
    permission: "ADMIN_DASHBOARD_VIEW",
    input: z.object({}).strict(),
    inputSchema: { type: "object", properties: {} },
    run: async (_input, { now }) => {
      const dayStart = startOfEdmontonDay(now);
      const dayEnd = new Date(dayStart.getTime() + DAY_MS);
      const [pipeline, leadsNew, leadsOverdue, leadsContacted, sessionsToday, pendingPayment, safetyOpen, transfersFailed, alertsFailed, signups] = await Promise.all([
        loadTutorPipeline(now),
        db.matchingLead.count({ where: { status: "NEW" } }),
        db.matchingLead.count({ where: { status: "NEW", createdAt: { lt: new Date(now.getTime() - DAY_MS) } } }),
        db.matchingLead.count({ where: { status: "CONTACTED" } }),
        db.booking.findMany({
          where: { startAt: { gte: dayStart, lt: dayEnd }, status: { in: ["CONFIRMED", "COMPLETED"] } },
          select: { startAt: true, status: true, mode: true, subject: { select: { slug: true } }, tutorProfile: { select: { user: { select: { name: true } } } }, studentProfile: { select: { firstName: true } } },
          orderBy: { startAt: "asc" },
          take: 50,
        }),
        db.booking.count({ where: { status: "PENDING_PAYMENT" } }),
        db.safetyConcernReport.groupBy({ by: ["immediateDanger"], where: { status: { not: "RESOLVED" } }, _count: true }),
        db.tutorTransfer.count({ where: { status: "FAILED" } }),
        db.adminAlertNotification.count({ where: { status: "FAILED" } }),
        db.user.groupBy({ by: ["role"], where: { createdAt: { gte: new Date(now.getTime() - DAY_MS) } }, _count: true }),
      ]);
      const waitingOnTeam = pipeline.filter((entry) => entry.owner === "admin");
      return {
        date: isoDay(dayStart),
        tutorApplications: {
          waitingOnTeam: waitingOnTeam.length,
          waitingOnCandidates: pipeline.length - waitingOnTeam.length,
          oldestWaitingOnTeam: waitingOnTeam
            .sort((a, b) => b.waitingDays - a.waitingDays)
            .slice(0, 5)
            .map((entry) => ({ tutorProfileId: entry.tutorProfileId, name: entry.tutorName, status: entry.status, nextAction: entry.nextAction, waitingDays: entry.waitingDays })),
        },
        familiesToMatch: { new: leadsNew, newOver24h: leadsOverdue, contacted: leadsContacted },
        sessionsToday: sessionsToday.map((booking) => ({
          startAt: booking.startAt.toISOString(),
          subject: booking.subject.slug,
          mode: booking.mode,
          tutor: booking.tutorProfile.user.name,
          student: booking.studentProfile.firstName,
          status: booking.status,
        })),
        bookingsAwaitingPayment: pendingPayment,
        openSafetyReports: {
          urgent: safetyOpen.find((row) => row.immediateDanger)?._count ?? 0,
          other: safetyOpen.find((row) => !row.immediateDanger)?._count ?? 0,
        },
        tutorTransfersFailed: transfersFailed,
        alertEmailsFailed: alertsFailed,
        signupsLast24h: Object.fromEntries(signups.map((row) => [row.role, row._count])),
      };
    },
  }),

  tool({
    name: "search_users",
    description: "Find accounts by name or email (partial, case-insensitive). Optional role filter. Returns at most 20 accounts.",
    permission: "ADMIN_USERS_READ",
    input: z.object({ query: z.string().trim().min(2).max(120), role: z.enum(["STUDENT", "PARENT", "TUTOR", "ADMIN", "SUPER_ADMIN"]).optional() }).strict(),
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Part of a name or email (2+ characters)." },
        role: { type: "string", enum: ["STUDENT", "PARENT", "TUTOR", "ADMIN", "SUPER_ADMIN"] },
      },
      required: ["query"],
    },
    run: async ({ query, role }) => {
      const users = await db.user.findMany({
        where: {
          ...(role ? { role } : {}),
          OR: [{ email: { contains: query, mode: "insensitive" } }, { name: { contains: query, mode: "insensitive" } }],
        },
        select: { id: true, name: true, email: true, role: true, createdAt: true, deactivatedAt: true, emailVerified: true, tutorProfile: { select: { id: true, applicationStatus: true } } },
        orderBy: { createdAt: "desc" },
        take: 20,
      });
      return users.map((user) => ({
        userId: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: isoDay(user.createdAt),
        emailVerified: Boolean(user.emailVerified),
        deactivated: Boolean(user.deactivatedAt),
        tutorProfileId: user.tutorProfile?.id ?? null,
        tutorApplicationStatus: user.tutorProfile?.applicationStatus ?? null,
      }));
    },
  }),

  tool({
    name: "get_user_overview",
    description: "One account in detail: role, status, children/parents links, tutor application facts, and their bookings (latest 15) with payment status.",
    permission: "ADMIN_USERS_READ",
    input: z.object({ userId: z.string().min(1).max(40) }).strict(),
    inputSchema: { type: "object", properties: { userId: { type: "string" } }, required: ["userId"] },
    run: async ({ userId }) => {
      const user = await db.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
          deactivatedAt: true,
          preferredLocale: true,
          studentProfile: { select: { id: true, firstName: true, lastName: true, city: true, province: true } },
          parentProfile: { select: { id: true, studentRelationships: { select: { status: true, studentProfile: { select: { id: true, firstName: true, lastName: true } } } } } },
          tutorProfile: { select: { id: true, applicationStatus: true, city: true, province: true, learningMode: true, stripeConnectStatus: true, payoutTier: true, ratingAverage: true, reviewCount: true } },
        },
      });
      if (!user) return { error: "NOT_FOUND" };
      const studentIds = [user.studentProfile?.id, ...(user.parentProfile?.studentRelationships.map((r) => r.studentProfile.id) ?? [])].filter((id): id is string => Boolean(id));
      const bookings = await db.booking.findMany({
        where: { OR: [...(studentIds.length ? [{ studentProfileId: { in: studentIds } }] : []), ...(user.tutorProfile ? [{ tutorProfileId: user.tutorProfile.id }] : [])] },
        select: { id: true, startAt: true, status: true, totalCents: true, subject: { select: { slug: true } }, payment: { select: { status: true, refundedAmountCents: true } } },
        orderBy: { startAt: "desc" },
        take: 15,
      });
      return {
        userId: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: isoDay(user.createdAt),
        deactivated: Boolean(user.deactivatedAt),
        language: user.preferredLocale,
        student: user.studentProfile,
        parentProfileId: user.parentProfile?.id ?? null,
        children: user.parentProfile?.studentRelationships.map((r) => ({ studentProfileId: r.studentProfile.id, name: `${r.studentProfile.firstName} ${r.studentProfile.lastName}`, link: r.status })) ?? [],
        tutor: user.tutorProfile,
        bookings: (studentIds.length || user.tutorProfile)
          ? bookings.map((b) => ({ bookingId: b.id, startAt: b.startAt.toISOString(), status: b.status, subject: b.subject.slug, total: money(b.totalCents), payment: b.payment?.status ?? null, refunded: money(b.payment?.refundedAmountCents) }))
          : [],
      };
    },
  }),

  tool({
    name: "list_tutor_applications",
    description: "Open tutor applications (not yet approved/rejected) with who has the ball (team or candidate), the next action and how many days it has been waiting. Optional filter on who must act.",
    permission: "ADMIN_TUTORS_READ",
    input: z.object({ waitingOn: z.enum(["admin", "candidate"]).optional() }).strict(),
    inputSchema: { type: "object", properties: { waitingOn: { type: "string", enum: ["admin", "candidate"], description: "admin = the team must act." } } },
    run: async ({ waitingOn }, { now }) => {
      const pipeline = await loadTutorPipeline(now);
      return pipeline
        .filter((entry) => !waitingOn || entry.owner === waitingOn)
        .sort((a, b) => b.waitingDays - a.waitingDays)
        .map((entry) => ({ tutorProfileId: entry.tutorProfileId, name: entry.tutorName, email: entry.email, status: entry.status, waitingOn: entry.owner, nextAction: entry.nextAction, waitingDays: entry.waitingDays }));
    },
  }),

  tool({
    name: "get_tutor",
    description: "One tutor (or candidate) in detail: application status, subjects, levels, languages, mode, city, experience, documents (type and review status only), training and exam progress, Stripe payout status, bookings count.",
    permission: "ADMIN_TUTORS_READ",
    input: z.object({ tutorProfileId: z.string().min(1).max(40) }).strict(),
    inputSchema: { type: "object", properties: { tutorProfileId: { type: "string" } }, required: ["tutorProfileId"] },
    run: async ({ tutorProfileId }) => {
      const tutor = await db.tutorProfile.findUnique({
        where: { id: tutorProfileId },
        select: {
          id: true,
          slug: true,
          headline: true,
          yearsExperience: true,
          applicationStatus: true,
          payoutTier: true,
          learningMode: true,
          city: true,
          province: true,
          stripeConnectStatus: true,
          ratingAverage: true,
          reviewCount: true,
          createdAt: true,
          tutorAgreementAcceptedAt: true,
          user: { select: { id: true, name: true, email: true, deactivatedAt: true } },
          subjects: { select: { subject: { select: { slug: true } } } },
          levels: { select: { academicLevel: { select: { slug: true } } } },
          languages: { select: { language: true } },
          documents: { select: { id: true, type: true, status: true, uploadedAt: true, rejectionReason: true }, orderBy: { uploadedAt: "desc" } },
          trainingProgress: { select: { completedAt: true } },
          examAttempts: { select: { attemptNumber: true, passed: true, submittedAt: true }, orderBy: { submittedAt: "desc" }, take: 3 },
          _count: { select: { bookings: true } },
        },
      });
      if (!tutor) return { error: "NOT_FOUND" };
      return {
        ...tutor,
        user: { userId: tutor.user.id, name: tutor.user.name, email: tutor.user.email, deactivated: Boolean(tutor.user.deactivatedAt) },
        subjects: tutor.subjects.map((s) => s.subject.slug),
        levels: tutor.levels.map((l) => l.academicLevel.slug),
        languages: tutor.languages.map((l) => l.language),
        trainingModulesCompleted: tutor.trainingProgress.filter((p) => p.completedAt).length,
        trainingProgress: undefined,
        bookingsCount: tutor._count.bookings,
        _count: undefined,
        publicProfilePath: `/fr/tutors/${tutor.slug}`,
        adminPath: `/fr/admin/tutors/${tutor.id}`,
      };
    },
  }),

  tool({
    name: "find_tutors",
    description:
      "Approved, bookable tutors that fit a family's need. All filters optional: subject slug (math, english, french, science, chemistry, physics, biology, computer-science, exam-prep, elementary), level slug (elementary, middleSchool, highSchool, cegepCollege, university, adultLearner), mode (ONLINE or IN_PERSON), city. Returns up to 15, best rated first, with their Stripe payout readiness.",
    permission: "ADMIN_TUTORS_READ",
    input: z
      .object({
        subject: z.string().trim().max(60).optional(),
        level: z.string().trim().max(60).optional(),
        mode: z.enum(["ONLINE", "IN_PERSON"]).optional(),
        city: z.string().trim().max(120).optional(),
      })
      .strict(),
    inputSchema: {
      type: "object",
      properties: {
        subject: { type: "string" },
        level: { type: "string" },
        mode: { type: "string", enum: ["ONLINE", "IN_PERSON"] },
        city: { type: "string" },
      },
    },
    run: async ({ subject, level, mode, city }) => {
      const tutors = await db.tutorProfile.findMany({
        where: {
          ...BOOKABLE_TUTOR_WHERE,
          ...(subject ? { subjects: { some: { subject: { slug: subject } } } } : {}),
          ...(level ? { levels: { some: { academicLevel: { slug: level } } } } : {}),
          ...(mode ? { learningMode: { in: [mode, "BOTH"] } } : {}),
          ...(city && mode !== "ONLINE" ? { city: { contains: city, mode: "insensitive" } } : {}),
        },
        select: {
          id: true,
          slug: true,
          learningMode: true,
          city: true,
          yearsExperience: true,
          ratingAverage: true,
          reviewCount: true,
          payoutTier: true,
          stripeConnectStatus: true,
          user: { select: { name: true, email: true } },
          subjects: { select: { subject: { select: { slug: true } } } },
          languages: { select: { language: true } },
          availability: { select: { dayOfWeek: true, startTime: true, endTime: true } },
        },
        orderBy: [{ ratingAverage: "desc" }, { reviewCount: "desc" }],
        take: 15,
      });
      return tutors.map((t) => ({
        tutorProfileId: t.id,
        name: t.user.name,
        email: t.user.email,
        mode: t.learningMode,
        city: t.city,
        yearsExperience: t.yearsExperience,
        rating: t.reviewCount ? t.ratingAverage : null,
        reviews: t.reviewCount,
        tier: t.payoutTier,
        canBePaid: t.stripeConnectStatus === "ACTIVE",
        subjects: t.subjects.map((s) => s.subject.slug),
        languages: t.languages.map((l) => l.language),
        weeklyAvailability: t.availability.map((a) => `${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][a.dayOfWeek]} ${a.startTime}-${a.endTime}`),
        publicProfilePath: `/fr/tutors/${t.slug}`,
      }));
    },
  }),

  tool({
    name: "list_matching_leads",
    description: "Families who could not find a tutor (the 'Familles à jumeler' queue). Default: those still to handle (NEW and CONTACTED).",
    permission: "ADMIN_QUICKMATCH_READ",
    input: z.object({ status: z.enum(["OPEN", "NEW", "CONTACTED", "ASSIGNED", "CLOSED", "ALL"]).optional() }).strict(),
    inputSchema: { type: "object", properties: { status: { type: "string", enum: ["OPEN", "NEW", "CONTACTED", "ASSIGNED", "CLOSED", "ALL"] } } },
    run: async ({ status = "OPEN" }, { now }) => {
      const leads = await db.matchingLead.findMany({
        where: status === "ALL" ? {} : status === "OPEN" ? { status: { in: ["NEW", "CONTACTED"] } } : { status },
        orderBy: { createdAt: "asc" },
        take: 50,
      });
      return leads.map((lead) => ({
        leadId: lead.id,
        status: lead.status,
        source: lead.source,
        hoursWaiting: Math.floor((now.getTime() - lead.createdAt.getTime()) / 3_600_000),
        contactName: lead.contactName,
        contactEmail: lead.contactEmail,
        contactPhone: lead.contactPhone,
        studentName: lead.studentName,
        subject: lead.subjectSlug ?? lead.subjectText,
        subjectDetails: lead.subjectText,
        level: lead.levelSlug,
        mode: lead.tutoringMode,
        city: lead.city,
        requestedStartAt: lead.requestedStartAt?.toISOString() ?? null,
        availability: lead.availability,
        familyMessage: lead.message,
        assignedTutorName: lead.assignedTutorName,
        adminNote: lead.adminNote,
        adminPath: `/fr/admin/matching-leads/${lead.id}`,
      }));
    },
  }),

  tool({
    name: "list_bookings",
    description: "Bookings in a date range (by session start; default: the last 7 days to the next 7 days), optionally by status. Up to 100, with subject, tutor, student, price and payment status.",
    permission: "ADMIN_BOOKINGS_READ",
    input: dateRange.extend({ status: z.enum(["PENDING_PAYMENT", "CONFIRMED", "CANCELLED", "COMPLETED", "NO_SHOW", "REFUNDED"]).optional() }).strict(),
    inputSchema: {
      type: "object",
      properties: {
        from: { type: "string", description: "YYYY-MM-DD" },
        to: { type: "string", description: "YYYY-MM-DD" },
        status: { type: "string", enum: ["PENDING_PAYMENT", "CONFIRMED", "CANCELLED", "COMPLETED", "NO_SHOW", "REFUNDED"] },
      },
    },
    run: async ({ from, to, status }, { now }) => {
      const range = from || to ? resolveRange({ from, to }, now, 7) : { from: new Date(now.getTime() - 7 * DAY_MS), to: new Date(now.getTime() + 7 * DAY_MS) };
      const bookings = await db.booking.findMany({
        where: { startAt: { gte: range.from, lte: range.to }, ...(status ? { status } : { status: { not: "DRAFT" } }) },
        select: {
          id: true,
          startAt: true,
          status: true,
          mode: true,
          totalCents: true,
          tutorPayoutCents: true,
          subject: { select: { slug: true } },
          tutorProfile: { select: { user: { select: { name: true } } } },
          studentProfile: { select: { firstName: true, lastName: true } },
          payment: { select: { status: true, refundedAmountCents: true } },
        },
        orderBy: { startAt: "asc" },
        take: 100,
      });
      return {
        from: isoDay(range.from),
        to: isoDay(range.to),
        count: bookings.length,
        bookings: bookings.map((b) => ({
          bookingId: b.id,
          startAt: b.startAt.toISOString(),
          status: b.status,
          mode: b.mode,
          subject: b.subject.slug,
          tutor: b.tutorProfile.user.name,
          student: `${b.studentProfile.firstName} ${b.studentProfile.lastName}`,
          total: money(b.totalCents),
          tutorPayout: money(b.tutorPayoutCents),
          payment: b.payment?.status ?? null,
          refunded: money(b.payment?.refundedAmountCents),
        })),
      };
    },
  }),

  tool({
    name: "get_revenue_summary",
    description: "Money over a period (default: last 30 days), all amounts in CAD: payments captured, refunds, net collected, tutor earnings (pending/eligible/transferred), platform margin, and counts. Read-only reporting.",
    permission: "ADMIN_PAYMENTS_READ",
    input: dateRange,
    inputSchema: { type: "object", properties: { from: { type: "string", description: "YYYY-MM-DD" }, to: { type: "string", description: "YYYY-MM-DD" } } },
    run: async (input, { now }) => {
      const range = resolveRange(input, now, 30);
      const [payments, earnings, completed] = await Promise.all([
        db.payment.findMany({
          where: { capturedAt: { gte: range.from, lte: range.to } },
          select: { amountCents: true, refundedAmountCents: true, stripeFeeCents: true },
        }),
        db.tutorEarning.groupBy({ by: ["status"], where: { createdAt: { gte: range.from, lte: range.to } }, _sum: { amountCents: true }, _count: true }),
        db.booking.count({ where: { status: "COMPLETED", startAt: { gte: range.from, lte: range.to } } }),
      ]);
      const captured = payments.reduce((sum, p) => sum + p.amountCents, 0);
      const refunded = payments.reduce((sum, p) => sum + (p.refundedAmountCents ?? 0), 0);
      const stripeFees = payments.reduce((sum, p) => sum + (p.stripeFeeCents ?? 0), 0);
      const tutorTotal = earnings.filter((e) => e.status !== "CANCELLED").reduce((sum, e) => sum + (e._sum.amountCents ?? 0), 0);
      return {
        from: isoDay(range.from),
        to: isoDay(range.to),
        paymentsCaptured: { count: payments.length, amount: money(captured) },
        refunded: money(refunded),
        netCollected: money(captured - refunded),
        stripeFees: money(stripeFees),
        tutorEarnings: Object.fromEntries(earnings.map((e) => [e.status, { count: e._count, amount: money(e._sum.amountCents) }])),
        estimatedPlatformMargin: money(captured - refunded - tutorTotal - stripeFees),
        sessionsCompleted: completed,
      };
    },
  }),
  // MARKETING1 — the marketing dashboard's figures, so the assistant can answer
  // acquisition and conversion questions. Counts and amounts only.
  tool({
    name: "get_marketing_overview",
    description: "Marketing and growth figures for the last N days (7, 30 or 90; default 30) compared with the previous N days: new families signed up, families who paid for the first time, paid sessions, revenue collected net of refunds (CAD), new tutor applicants, matching leads (by source, still new, overdue), promo code uses and discounts, family and tutor referrals, conversion of families signed up in the last 90 days, and a 12-week sign-up trend. Also includes website traffic (Google Analytics: visitors, sessions, page views, channels, top pages, cities) and Google search performance (Search Console: clicks, impressions, average position, top queries) when connected.",
    permission: "ADMIN_PAYMENTS_READ",
    input: z.object({ days: z.union([z.literal(7), z.literal(30), z.literal(90)]).optional() }),
    inputSchema: { type: "object", properties: { days: { type: "integer", enum: [7, 30, 90], description: "Period length in days (default 30)" } } },
    run: async (input, { now }) => {
      const [data, google, posthog, bing] = await Promise.all([getMarketingOverview({ periodDays: input.days ?? 30, now }), getGoogleMarketing({ periodDays: input.days ?? 30, now }), getPostHogMarketing({ periodDays: input.days ?? 30 }), getBingMarketing({ periodDays: input.days ?? 30, now })]);
      return {
        ...data,
        from: isoDay(data.from),
        to: isoDay(data.to),
        revenue: { current: money(data.revenueCents.current), previous: money(data.revenueCents.previous) },
        revenueCents: undefined,
        promotions: { ...data.promotions, discount: money(data.promotions.discountCents), discountCents: undefined },
        google: google.status === "ok" ? google.data : "not connected (Google Analytics / Search Console credentials missing)",
        onSiteBehaviour: posthog.status === "ok" ? posthog.data : `PostHog ${posthog.status === "error" ? "unavailable" : "not connected"}`,
        bingSearch: bing.status === "ok" ? bing.data : `Bing ${bing.status === "error" ? "unavailable" : "not connected"}`,
      };
    },
  }),
  // CAMPAIGNS2 — email campaigns (drafts and schedules are confirmed by the admin).
  ...CAMPAIGN_TOOLS,
];

ADMIN_TOOLS.push(
  tool({
    name: "list_admins",
    description: "Administrators of the platform (role, active or suspended, permissions) and pending admin invitations.",
    permission: "ADMIN_ADMINS_VIEW",
    input: z.object({}).strict(),
    inputSchema: { type: "object", properties: {} },
    run: async (_input, { now }) => {
      const [admins, invitations] = await Promise.all([
        db.user.findMany({
          where: { role: { in: ["ADMIN", "SUPER_ADMIN"] } },
          select: { id: true, name: true, email: true, role: true, deactivatedAt: true, createdAt: true, adminPermissions: { select: { permission: true } } },
          orderBy: { createdAt: "asc" },
        }),
        db.adminInvitation.findMany({
          where: { acceptedAt: null, revokedAt: null, expiresAt: { gt: now } },
          select: { id: true, email: true, firstName: true, lastName: true, rolePreset: true, expiresAt: true },
        }),
      ]);
      return {
        admins: admins.map((a) => ({ adminUserId: a.id, name: a.name, email: a.email, role: a.role, suspended: Boolean(a.deactivatedAt), since: isoDay(a.createdAt), permissions: a.role === "SUPER_ADMIN" ? "ALL" : a.adminPermissions.map((p) => p.permission) })),
        pendingInvitations: invitations.map((i) => ({ invitationId: i.id, name: `${i.firstName} ${i.lastName}`, email: i.email, preset: i.rolePreset, expiresAt: i.expiresAt.toISOString() })),
      };
    },
  }) as unknown as (typeof ADMIN_TOOLS)[number]
);

export type AdminToolName = (typeof ADMIN_TOOLS)[number]["name"];

export function findAdminTool(name: string): AdminTool | undefined {
  return ADMIN_TOOLS.find((candidate) => candidate.name === name) as AdminTool | undefined;
}
