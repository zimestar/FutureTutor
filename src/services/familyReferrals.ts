import "server-only";
import { randomBytes } from "crypto";
import { db } from "@/lib/db";
import { Prisma } from "@/generated/prisma/client";
import { notifyUser } from "@/lib/notify";
import { writeAuditLog } from "@/lib/audit";

/**
 * FAMILY-REFERRAL1 — families invite families.
 *
 * Every family account (parent or self-managed student) has one personal
 * link (/signup?parrain=CODE). A new parent or student who signs up from it:
 *  - gets a personal WELCOME code: FAMILY_REFERRAL_WELCOME_CENTS off their
 *    first session (first booking only, one use, 90 days);
 *  - once their first session is COMPLETED, the referrer gets a personal
 *    THANK-YOU code: FAMILY_REFERRAL_REWARD_CENTS off any session (one use,
 *    180 days). At most MAX_REWARDS_PER_YEAR thank-you codes per referrer.
 *
 * Rewards are promotion codes restricted to one account, so they go through
 * the same money rules as every code (promotions.ts): taken from
 * FutureTutor's margin only, capped to keep the minimum spread, the tutor is
 * always paid in full. No money ever moves here.
 */

export const FAMILY_REFERRAL_WELCOME_CENTS = 1000;
export const FAMILY_REFERRAL_REWARD_CENTS = 1000;
const WELCOME_VALID_DAYS = 90;
const REWARD_VALID_DAYS = 180;
const MAX_REWARDS_PER_YEAR = 10;
export const FAMILY_REFERRAL_CODE_PATTERN = /^[A-Z0-9]{6,12}$/;
const DAY_MS = 24 * 3600_000;

type FamilyRole = "PARENT" | "STUDENT";
const isFamilyRole = (role: string): role is FamilyRole => role === "PARENT" || role === "STUDENT";

function randomCode(length: number): string {
  // Unambiguous alphabet (no 0/O, 1/I).
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(length);
  return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}

export function normalizeFamilyReferralCode(raw: string | null | undefined): string | null {
  const code = (raw ?? "").trim().toUpperCase();
  return FAMILY_REFERRAL_CODE_PATTERN.test(code) ? code : null;
}

/** The family's personal link code (created on first need). */
export async function getOrCreateFamilyReferralCode(userId: string): Promise<string> {
  const existing = await db.familyReferralLink.findUnique({ where: { userId }, select: { code: true } });
  if (existing) return existing.code;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      const created = await db.familyReferralLink.create({ data: { userId, code: randomCode(8) } });
      return created.code;
    } catch (error) {
      if (!(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002")) throw error;
      const again = await db.familyReferralLink.findUnique({ where: { userId }, select: { code: true } });
      if (again) return again.code;
    }
  }
  throw new Error("FAMILY_REFERRAL_CODE_UNAVAILABLE");
}

async function createPersonalPromotion(
  tx: Prisma.TransactionClient,
  params: { userId: string; prefix: string; name: string; amountCents: number; firstBookingOnly: boolean; validDays: number; now: Date }
) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = `${params.prefix}-${randomCode(6)}`;
    const clash = await tx.promotion.findUnique({ where: { code }, select: { id: true } });
    if (clash) continue;
    return tx.promotion.create({
      data: {
        code,
        name: params.name,
        discountType: "AMOUNT",
        discountValue: params.amountCents,
        firstBookingOnly: params.firstBookingOnly,
        maxRedemptions: 1,
        startsAt: params.now,
        endsAt: new Date(params.now.getTime() + params.validDays * DAY_MS),
        restrictedToUserId: params.userId,
      },
    });
  }
  throw new Error("PERSONAL_PROMOTION_CODE_UNAVAILABLE");
}

/**
 * Right after a parent or student account is created from a family's link.
 * Never throws: a referral must never block a signup.
 */
export async function attachFamilyReferralOnSignup(params: { userId: string; role: string; rawCode?: string | null; locale: "fr" | "en"; now?: Date }): Promise<void> {
  try {
    const code = normalizeFamilyReferralCode(params.rawCode);
    if (!code || !isFamilyRole(params.role)) return;
    const link = await db.familyReferralLink.findUnique({ where: { code }, select: { userId: true } });
    if (!link || link.userId === params.userId) return;
    const referrer = await db.user.findUnique({ where: { id: link.userId }, select: { role: true, deactivatedAt: true } });
    if (!referrer || referrer.deactivatedAt || !isFamilyRole(referrer.role)) return;
    const now = params.now ?? new Date();
    await db.$transaction(async (tx) => {
      const referral = await tx.familyReferral.create({ data: { referrerUserId: link.userId, refereeUserId: params.userId, signedUpAt: now } });
      const welcome = await createPersonalPromotion(tx, {
        userId: params.userId,
        prefix: params.locale === "fr" ? "BIENVENUE" : "WELCOME",
        name: "Family referral — welcome",
        amountCents: FAMILY_REFERRAL_WELCOME_CENTS,
        firstBookingOnly: true,
        validDays: WELCOME_VALID_DAYS,
        now,
      });
      await tx.familyReferral.update({ where: { id: referral.id }, data: { welcomePromotionId: welcome.id } });
      await writeAuditLog({ actorUserId: params.userId, action: "family_referral.signed_up", entityType: "FamilyReferral", entityId: referral.id }, tx);
    });
  } catch (error) {
    console.error("[family-referrals] attach on signup failed", error instanceof Error ? error.message : String(error));
  }
}

/**
 * Moves SIGNED_UP referrals to QUALIFIED once the new family has a completed
 * session it paid for, and gives the referrer a thank-you code. Idempotent
 * (atomic status claim); run by the daily cron and when the dashboard opens.
 */
export async function advanceFamilyReferrals(params: { referrerUserId?: string; now?: Date } = {}): Promise<{ qualified: number }> {
  const now = params.now ?? new Date();
  const pending = await db.familyReferral.findMany({
    where: { status: "SIGNED_UP", ...(params.referrerUserId ? { referrerUserId: params.referrerUserId } : {}) },
    select: { id: true, referrerUserId: true, refereeUserId: true },
    take: 500,
  });
  let qualified = 0;
  for (const referral of pending) {
    const completed = await db.booking.count({ where: { status: "COMPLETED", payment: { payerUserId: referral.refereeUserId, capturedAt: { not: null } } } });
    if (!completed) continue;
    const done = await db.$transaction(async (tx) => {
      const claimed = await tx.familyReferral.updateMany({ where: { id: referral.id, status: "SIGNED_UP" }, data: { status: "QUALIFIED", qualifiedAt: now } });
      if (!claimed.count) return false;
      const rewardsThisYear = await tx.familyReferral.count({
        where: { referrerUserId: referral.referrerUserId, rewardPromotionId: { not: null }, qualifiedAt: { gte: new Date(now.getTime() - 365 * DAY_MS) } },
      });
      const referrer = await tx.user.findUnique({ where: { id: referral.referrerUserId }, select: { deactivatedAt: true, preferredLocale: true } });
      if (!referrer || referrer.deactivatedAt || rewardsThisYear >= MAX_REWARDS_PER_YEAR) {
        await writeAuditLog({ action: "family_referral.qualified_without_reward", entityType: "FamilyReferral", entityId: referral.id }, tx);
        return true;
      }
      const reward = await createPersonalPromotion(tx, {
        userId: referral.referrerUserId,
        prefix: referrer.preferredLocale === "en" ? "THANKS" : "MERCI",
        name: "Family referral — thank you",
        amountCents: FAMILY_REFERRAL_REWARD_CENTS,
        firstBookingOnly: false,
        validDays: REWARD_VALID_DAYS,
        now,
      });
      await tx.familyReferral.update({ where: { id: referral.id }, data: { rewardPromotionId: reward.id } });
      await notifyUser(tx, {
        userId: referral.referrerUserId,
        type: "family_referral.rewarded",
        title: "Thank you for your referral",
        body: `The family you referred has completed its first session. Your code ${reward.code} gives you $${(FAMILY_REFERRAL_REWARD_CENTS / 100).toFixed(0)} off your next session.`,
        metadata: { familyReferralId: referral.id },
        dedupeKey: `family_referral:${referral.id}:rewarded`,
      });
      await writeAuditLog({ action: "family_referral.rewarded", entityType: "FamilyReferral", entityId: referral.id, metadata: { promotionId: reward.id } }, tx);
      return true;
    });
    if (done) qualified += 1;
  }
  return { qualified };
}

export interface FamilyCodeView {
  code: string;
  amountCents: number;
  endsAt: Date | null;
  used: boolean;
  expired: boolean;
}

async function codeViews(promotionIds: string[], now: Date): Promise<Map<string, FamilyCodeView>> {
  if (!promotionIds.length) return new Map();
  const promotions = await db.promotion.findMany({ where: { id: { in: promotionIds } }, select: { id: true, code: true, discountValue: true, endsAt: true, _count: { select: { redemptions: true } } } });
  return new Map(
    promotions.map((p) => [p.id, { code: p.code, amountCents: p.discountValue, endsAt: p.endsAt, used: p._count.redemptions > 0, expired: Boolean(p.endsAt && p.endsAt <= now) }])
  );
}

/** Everything the family dashboard card shows. */
export async function getFamilyReferralOverview(userId: string, now = new Date()) {
  await advanceFamilyReferrals({ referrerUserId: userId, now }).catch(() => undefined);
  const [code, sent, received] = await Promise.all([
    getOrCreateFamilyReferralCode(userId),
    db.familyReferral.findMany({ where: { referrerUserId: userId }, orderBy: { signedUpAt: "desc" }, take: 50, select: { id: true, refereeUserId: true, status: true, signedUpAt: true, rewardPromotionId: true } }),
    db.familyReferral.findUnique({ where: { refereeUserId: userId }, select: { welcomePromotionId: true } }),
  ]);
  const referees = await db.user.findMany({ where: { id: { in: sent.map((r) => r.refereeUserId) } }, select: { id: true, name: true } });
  const names = new Map(referees.map((u) => [u.id, u.name?.split(" ")[0] ?? ""]));
  const views = await codeViews([...sent.map((r) => r.rewardPromotionId), received?.welcomePromotionId].filter((v): v is string => Boolean(v)), now);
  return {
    code,
    welcomeCents: FAMILY_REFERRAL_WELCOME_CENTS,
    rewardCents: FAMILY_REFERRAL_REWARD_CENTS,
    welcome: received?.welcomePromotionId ? views.get(received.welcomePromotionId) ?? null : null,
    referrals: sent.map((r) => ({
      id: r.id,
      firstName: names.get(r.refereeUserId) ?? "",
      status: r.status,
      signedUpAt: r.signedUpAt,
      reward: r.rewardPromotionId ? views.get(r.rewardPromotionId) ?? null : null,
    })),
  };
}

/** Admin view: every family referral with both names and code usage. */
export async function listFamilyReferralsForAdmin(now = new Date()) {
  await advanceFamilyReferrals({ now }).catch(() => undefined);
  const rows = await db.familyReferral.findMany({ orderBy: { signedUpAt: "desc" }, take: 300 });
  const userIds = [...new Set(rows.flatMap((r) => [r.referrerUserId, r.refereeUserId]))];
  const users = await db.user.findMany({ where: { id: { in: userIds } }, select: { id: true, name: true, email: true } });
  const byId = new Map(users.map((u) => [u.id, u]));
  const views = await codeViews(rows.flatMap((r) => [r.welcomePromotionId, r.rewardPromotionId]).filter((v): v is string => Boolean(v)), now);
  return rows.map((r) => ({
    id: r.id,
    status: r.status,
    signedUpAt: r.signedUpAt,
    qualifiedAt: r.qualifiedAt,
    referrer: byId.get(r.referrerUserId) ?? null,
    referee: byId.get(r.refereeUserId) ?? null,
    welcome: r.welcomePromotionId ? views.get(r.welcomePromotionId) ?? null : null,
    reward: r.rewardPromotionId ? views.get(r.rewardPromotionId) ?? null : null,
  }));
}
