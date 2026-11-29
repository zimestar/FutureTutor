import "server-only";
import { db } from "@/lib/db";
import type { TutorTier } from "@/generated/prisma/enums";

/**
 * TUTOR-LANDING2 — the hourly payout grid shown by the "Become a tutor"
 * earnings simulator, read live from TutorBasePayoutRule so the page never
 * drifts from what tutors are really paid. One amount per (tier, level):
 * the average of the active 60-minute rules across subjects (subjects share
 * the same amount today). Returns null when no rule exists, so the page can
 * hide the simulator rather than show invented numbers.
 */

export const TIER_ORDER: TutorTier[] = ["NEW", "VERIFIED", "SENIOR", "ELITE"];
export const LEVEL_ORDER = ["elementary", "middleSchool", "highSchool", "cegepCollege", "university", "adultLearner"] as const;
export type LevelSlug = (typeof LEVEL_ORDER)[number];

export interface PayoutGrid {
  /** cents per hour, by tier then level */
  hourlyCents: Record<TutorTier, Partial<Record<LevelSlug, number>>>;
  levels: LevelSlug[];
  minCents: number;
  maxCents: number;
}

export async function loadTutorPayoutGrid(now = new Date()): Promise<PayoutGrid | null> {
  try {
    const rules = await db.tutorBasePayoutRule.findMany({
      where: { isActive: true, effectiveFrom: { lte: now }, OR: [{ effectiveUntil: null }, { effectiveUntil: { gt: now } }] },
      select: { tutorTier: true, baseDurationMinutes: true, payoutCents: true, academicLevel: { select: { slug: true } } },
    });
    // A rule for a specific level wins; a rule with no level is the tier's
    // default for every level (same precedence as the pricing engine).
    const sums = new Map<string, { total: number; count: number }>();
    for (const rule of rules) {
      const level = rule.academicLevel?.slug ?? "*";
      if ((level !== "*" && !LEVEL_ORDER.includes(level as LevelSlug)) || rule.baseDurationMinutes <= 0) continue;
      const hourly = (rule.payoutCents * 60) / rule.baseDurationMinutes;
      const key = `${rule.tutorTier}|${level}`;
      const entry = sums.get(key) ?? { total: 0, count: 0 };
      entry.total += hourly;
      entry.count += 1;
      sums.set(key, entry);
    }
    if (sums.size === 0) return null;
    const average = (key: string) => {
      const entry = sums.get(key);
      return entry ? Math.round(entry.total / entry.count / 100) * 100 : undefined;
    };
    const hourlyCents = { NEW: {}, VERIFIED: {}, SENIOR: {}, ELITE: {} } as PayoutGrid["hourlyCents"];
    const values: number[] = [];
    for (const tier of TIER_ORDER) {
      for (const level of LEVEL_ORDER) {
        const cents = average(`${tier}|${level}`) ?? average(`${tier}|*`);
        if (cents == null) continue;
        hourlyCents[tier][level] = cents;
        values.push(cents);
      }
    }
    if (values.length === 0) return null;
    const levels = LEVEL_ORDER.filter((level) => TIER_ORDER.some((tier) => hourlyCents[tier][level] != null));
    return { hourlyCents, levels, minCents: Math.min(...values), maxCents: Math.max(...values) };
  } catch {
    return null;
  }
}
