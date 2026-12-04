import "server-only";
import { db } from "@/lib/db";

/**
 * MARKETING1 — acquisition and conversion figures from FutureTutor's own
 * data (no third-party tracking): new families and tutor applicants,
 * first-time paying families, revenue collected, matching leads, promo
 * codes and referrals, compared with the previous period, plus a 12-week
 * trend. Read-only. Counts only; no personal data leaves this module.
 */

const DAY_MS = 24 * 3600_000;
const FAMILY_ROLES = ["PARENT", "STUDENT"] as const;

export interface PeriodValue {
  current: number;
  previous: number;
}

export interface MarketingOverview {
  periodDays: number;
  from: Date;
  to: Date;
  newFamilies: PeriodValue;
  newTutorApplicants: PeriodValue;
  firstTimePayers: PeriodValue;
  paidSessions: PeriodValue;
  revenueCents: PeriodValue;
  /** Families who signed up in the last 90 days and have paid at least once. */
  recentSignupConversion: { signups: number; paid: number };
  matchingLeads: { created: PeriodValue; directoryForm: number; quickMatchNoTutor: number; stillNew: number; overdue: number };
  /** IMMERSION1 — leads from campaign landing pages, by campaign and UTM source (from the audit trail). */
  campaignLeads: { campaign: string; source: string; count: number }[];
  /** SIGNUP-SOURCE1 — accounts created in the period from a tracked link, by source/campaign/content. */
  signupSources: { source: string; campaign: string | null; content: string | null; families: number; tutors: number }[];
  promotions: { redemptions: PeriodValue; discountCents: number; topCodes: { code: string; uses: number }[] };
  referrals: { familySignups: PeriodValue; familyQualified: number; tutorInvites: PeriodValue; tutorQualified: number };
  weekly: { weekStart: string; families: number; firstPayments: number }[];
}

function startOfWeek(date: Date): Date {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = (d.getUTCDay() + 6) % 7; // Monday = 0
  return new Date(d.getTime() - day * DAY_MS);
}

export async function getMarketingOverview(params: { periodDays?: number; now?: Date } = {}): Promise<MarketingOverview> {
  const periodDays = params.periodDays ?? 30;
  const to = params.now ?? new Date();
  const from = new Date(to.getTime() - periodDays * DAY_MS);
  const previousFrom = new Date(from.getTime() - periodDays * DAY_MS);
  const inPeriod = { gte: from, lt: to };
  const inPrevious = { gte: previousFrom, lt: from };
  const weeksStart = startOfWeek(new Date(to.getTime() - 11 * 7 * DAY_MS));
  const ninetyDaysAgo = new Date(to.getTime() - 90 * DAY_MS);

  const countUsers = (roles: readonly string[], createdAt: { gte: Date; lt: Date }) =>
    db.user.count({ where: { role: { in: roles as never }, createdAt } });

  const [
    familiesNow, familiesBefore, tutorsNow, tutorsBefore,
    paymentsNow, paymentsBefore, firstPayments,
    recentSignups, leadsNow, leadsBefore, leadsBySource, leadsNew, leadsOverdue,
    redemptionsNow, redemptionsBefore, redemptionStats, topCodes,
    famRefNow, famRefBefore, famQualified, tutRefNow, tutRefBefore, tutQualified,
    weeklyFamilies, campaignLeadRows, signupSourceRows,
  ] = await Promise.all([
    countUsers(FAMILY_ROLES, inPeriod),
    countUsers(FAMILY_ROLES, inPrevious),
    countUsers(["TUTOR"], inPeriod),
    countUsers(["TUTOR"], inPrevious),
    db.payment.aggregate({ where: { capturedAt: inPeriod }, _count: true, _sum: { amountCents: true, refundedAmountCents: true } }),
    db.payment.aggregate({ where: { capturedAt: inPrevious }, _count: true, _sum: { amountCents: true, refundedAmountCents: true } }),
    // First captured payment per payer (all time), to spot first-time payers.
    db.payment.groupBy({ by: ["payerUserId"], where: { capturedAt: { not: null } }, _min: { capturedAt: true } }),
    db.user.findMany({ where: { role: { in: FAMILY_ROLES as never }, createdAt: { gte: ninetyDaysAgo, lt: to } }, select: { id: true } }),
    db.matchingLead.count({ where: { createdAt: inPeriod } }),
    db.matchingLead.count({ where: { createdAt: inPrevious } }),
    db.matchingLead.groupBy({ by: ["source"], where: { createdAt: inPeriod }, _count: true }),
    db.matchingLead.count({ where: { status: "NEW" } }),
    db.matchingLead.count({ where: { status: "NEW", createdAt: { lt: new Date(to.getTime() - DAY_MS) } } }),
    db.promotionRedemption.count({ where: { createdAt: inPeriod } }),
    db.promotionRedemption.count({ where: { createdAt: inPrevious } }),
    db.promotionRedemption.aggregate({ where: { createdAt: inPeriod }, _sum: { discountCents: true } }),
    db.promotionRedemption.groupBy({ by: ["promotionId"], where: { createdAt: inPeriod }, _count: true, orderBy: { _count: { promotionId: "desc" } }, take: 5 }),
    db.familyReferral.count({ where: { signedUpAt: inPeriod } }),
    db.familyReferral.count({ where: { signedUpAt: inPrevious } }),
    db.familyReferral.count({ where: { status: "QUALIFIED", qualifiedAt: inPeriod } }),
    db.tutorReferral.count({ where: { invitedAt: inPeriod } }),
    db.tutorReferral.count({ where: { invitedAt: inPrevious } }),
    db.tutorReferral.count({ where: { status: { in: ["QUALIFIED", "REWARDED"] }, qualifiedAt: inPeriod } }),
    db.user.findMany({ where: { role: { in: FAMILY_ROLES as never }, createdAt: { gte: weeksStart, lt: to } }, select: { createdAt: true } }),
    db.auditLog.findMany({ where: { action: "matching_lead.created", createdAt: inPeriod }, select: { metadata: true } }),
    db.user.groupBy({ by: ["signupUtmSource", "signupUtmCampaign", "signupUtmContent", "role"], where: { createdAt: inPeriod, signupUtmSource: { not: null } }, _count: true }),
  ]);

  const firstPaidAt = new Map(firstPayments.map((row) => [row.payerUserId, row._min.capturedAt as Date]));
  const firsts = [...firstPaidAt.values()];
  const between = (d: Date, a: Date, b: Date) => d >= a && d < b;
  const recentPaid = recentSignups.filter((u) => firstPaidAt.has(u.id)).length;

  const codes = topCodes.length ? await db.promotion.findMany({ where: { id: { in: topCodes.map((r) => r.promotionId) } }, select: { id: true, code: true, restrictedToUserId: true } }) : [];
  const codeById = new Map(codes.map((c) => [c.id, c.restrictedToUserId ? "(personal referral code)" : c.code]));

  const weekly = Array.from({ length: 12 }, (_, i) => {
    const start = new Date(weeksStart.getTime() + i * 7 * DAY_MS);
    const end = new Date(start.getTime() + 7 * DAY_MS);
    return {
      weekStart: start.toISOString().slice(0, 10),
      families: weeklyFamilies.filter((u) => between(u.createdAt, start, end)).length,
      firstPayments: firsts.filter((d) => between(d, start, end)).length,
    };
  });

  const net = (agg: { _sum: { amountCents: number | null; refundedAmountCents: number | null } }) => (agg._sum.amountCents ?? 0) - (agg._sum.refundedAmountCents ?? 0);
  const campaignCounts = new Map<string, { campaign: string; source: string; count: number }>();
  for (const row of campaignLeadRows) {
    const meta = (row.metadata ?? {}) as { campaign?: unknown; utmSource?: unknown };
    if (typeof meta.campaign !== "string") continue;
    const source = typeof meta.utmSource === "string" && meta.utmSource ? meta.utmSource : "direct";
    const key = `${meta.campaign}|${source}`;
    const entry = campaignCounts.get(key) ?? { campaign: meta.campaign, source, count: 0 };
    entry.count += 1;
    campaignCounts.set(key, entry);
  }
  const campaignLeads = [...campaignCounts.values()].sort((a, b) => b.count - a.count);
  const signupSourceMap = new Map<string, MarketingOverview["signupSources"][number]>();
  for (const row of signupSourceRows) {
    if (!row.signupUtmSource) continue;
    const key = `${row.signupUtmSource}|${row.signupUtmCampaign ?? ""}|${row.signupUtmContent ?? ""}`;
    const entry = signupSourceMap.get(key) ?? { source: row.signupUtmSource, campaign: row.signupUtmCampaign, content: row.signupUtmContent, families: 0, tutors: 0 };
    if (row.role === "TUTOR") entry.tutors += row._count;
    else if ((FAMILY_ROLES as readonly string[]).includes(row.role)) entry.families += row._count;
    signupSourceMap.set(key, entry);
  }
  const signupSources = [...signupSourceMap.values()].sort((a, b) => b.families + b.tutors - (a.families + a.tutors));
  const bySource = (source: string) => leadsBySource.find((r) => r.source === source)?._count ?? 0;

  return {
    periodDays,
    from,
    to,
    newFamilies: { current: familiesNow, previous: familiesBefore },
    newTutorApplicants: { current: tutorsNow, previous: tutorsBefore },
    firstTimePayers: { current: firsts.filter((d) => between(d, from, to)).length, previous: firsts.filter((d) => between(d, previousFrom, from)).length },
    paidSessions: { current: paymentsNow._count, previous: paymentsBefore._count },
    revenueCents: { current: net(paymentsNow), previous: net(paymentsBefore) },
    recentSignupConversion: { signups: recentSignups.length, paid: recentPaid },
    matchingLeads: { created: { current: leadsNow, previous: leadsBefore }, directoryForm: bySource("DIRECTORY_REQUEST"), quickMatchNoTutor: bySource("QUICK_MATCH_NO_TUTOR"), stillNew: leadsNew, overdue: leadsOverdue },
    promotions: {
      redemptions: { current: redemptionsNow, previous: redemptionsBefore },
      discountCents: redemptionStats._sum.discountCents ?? 0,
      topCodes: topCodes.map((r) => ({ code: codeById.get(r.promotionId) ?? "?", uses: r._count })),
    },
    referrals: { familySignups: { current: famRefNow, previous: famRefBefore }, familyQualified: famQualified, tutorInvites: { current: tutRefNow, previous: tutRefBefore }, tutorQualified: tutQualified },
    campaignLeads,
    signupSources,
    weekly,
  };
}
