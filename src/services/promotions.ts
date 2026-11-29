import "server-only";
import { db } from "@/lib/db";
import { Prisma } from "@/generated/prisma/client";
import type { Promotion } from "@/generated/prisma/client";
import { calculateTax } from "@/services/tax";
import { writeAuditLog } from "@/lib/audit";

/**
 * PROMO1 — promotional codes.
 *
 * Money rules (owner decision 2026-11-30):
 *  - The discount comes out of FutureTutor's margin only. The tutor's payout
 *    quote is never touched: the tutor is always paid in full.
 *  - The discount is capped so the session keeps at least
 *    MarketplacePricingSettings.minimumGrossSpreadCents (the 5 $ floor) —
 *    a code can never make a session unprofitable.
 *  - A code is used once per account. "First booking only" codes are refused
 *    to anyone who already paid for a session.
 *
 * The discount is written on the CustomerPriceQuote BEFORE the payment is
 * prepared (totalCents already discounted), so Stripe, the Payment and the
 * Booking all read the same authoritative amount. The redemption row is
 * created inside the booking-creation transaction.
 */

export const PROMO_CODE_PATTERN = /^[A-Z0-9][A-Z0-9_-]{2,29}$/;

export function normalizePromoCode(raw: string | null | undefined): string | null {
  const code = (raw ?? "").trim().toUpperCase();
  return PROMO_CODE_PATTERN.test(code) ? code : null;
}

export type PromoRefusal =
  | "INVALID_CODE"
  | "NOT_FOUND"
  | "INACTIVE"
  | "NOT_STARTED"
  | "EXPIRED"
  | "EXHAUSTED"
  | "ALREADY_USED"
  | "FIRST_BOOKING_ONLY"
  | "NOT_APPLICABLE";

export class PromotionUnavailableError extends Error {
  constructor(public readonly reason: PromoRefusal) {
    super(`PROMOTION_UNAVAILABLE:${reason}`);
  }
}

/** Raw discount before the margin cap. */
export function rawDiscountCents(promotion: Pick<Promotion, "discountType" | "discountValue" | "maxDiscountCents">, subtotalCents: number): number {
  if (promotion.discountType === "AMOUNT") return Math.max(0, promotion.discountValue);
  const percent = Math.min(100, Math.max(0, promotion.discountValue));
  const amount = Math.round((subtotalCents * percent) / 100);
  return promotion.maxDiscountCents != null ? Math.min(amount, promotion.maxDiscountCents) : amount;
}

/** The discount actually granted: never below the platform's minimum margin, never above the price. */
export function cappedDiscountCents(params: { raw: number; subtotalCents: number; tutorPayoutCents: number; minimumGrossSpreadCents: number }): number {
  const headroom = params.subtotalCents - params.tutorPayoutCents - params.minimumGrossSpreadCents;
  return Math.max(0, Math.min(params.raw, headroom, params.subtotalCents));
}

async function checkEligibility(tx: Prisma.TransactionClient, promotion: Promotion, userId: string, now: Date): Promise<PromoRefusal | null> {
  // FAMILY-REFERRAL1 — a personal code does not exist for anyone else.
  if (promotion.restrictedToUserId && promotion.restrictedToUserId !== userId) return "NOT_FOUND";
  if (!promotion.isActive) return "INACTIVE";
  if (promotion.startsAt > now) return "NOT_STARTED";
  if (promotion.endsAt && promotion.endsAt <= now) return "EXPIRED";
  if (promotion.maxRedemptions != null) {
    const used = await tx.promotionRedemption.count({ where: { promotionId: promotion.id } });
    if (used >= promotion.maxRedemptions) return "EXHAUSTED";
  }
  if (await tx.promotionRedemption.findUnique({ where: { promotionId_userId: { promotionId: promotion.id, userId } }, select: { id: true } })) return "ALREADY_USED";
  if (promotion.firstBookingOnly) {
    const paidBefore = await tx.payment.count({ where: { payerUserId: userId, capturedAt: { not: null } } });
    if (paidBefore > 0) return "FIRST_BOOKING_ONLY";
  }
  return null;
}

export type ApplyPromotionResult =
  | { applied: true; code: string; discountCents: number; totalCents: number; taxCents: number }
  | { applied: false; reason: PromoRefusal };

/**
 * Applies a code to a direct-booking quote that has just been created
 * (ACTIVE, no Payment yet), given the tutor payout already quoted for it.
 * Never throws for a refusal: the quote simply keeps its full price.
 */
export async function applyPromotionToQuote(params: {
  customerPriceQuoteId: string;
  tutorPayoutCents: number;
  rawCode: string;
  userId: string;
  now?: Date;
}): Promise<ApplyPromotionResult> {
  const code = normalizePromoCode(params.rawCode);
  if (!code) return { applied: false, reason: "INVALID_CODE" };
  const now = params.now ?? new Date();

  return db.$transaction(
    async (tx) => {
      const promotion = await tx.promotion.findUnique({ where: { code } });
      if (!promotion) return { applied: false as const, reason: "NOT_FOUND" as const };
      const refusal = await checkEligibility(tx, promotion, params.userId, now);
      if (refusal) return { applied: false as const, reason: refusal };

      const quote = await tx.customerPriceQuote.findUnique({ where: { id: params.customerPriceQuoteId }, include: { payment: { select: { id: true } } } });
      // Only a fresh quote of this user, before any payment exists for it.
      if (!quote || quote.createdByUserId !== params.userId || quote.status !== "ACTIVE" || quote.payment || quote.promotionId) {
        return { applied: false as const, reason: "NOT_APPLICABLE" as const };
      }
      const settings = await tx.marketplacePricingSettings.findFirst({ select: { minimumGrossSpreadCents: true } });
      const discountCents = cappedDiscountCents({
        raw: rawDiscountCents(promotion, quote.subtotalCents),
        subtotalCents: quote.subtotalCents,
        tutorPayoutCents: params.tutorPayoutCents,
        minimumGrossSpreadCents: settings?.minimumGrossSpreadCents ?? 0,
      });
      if (discountCents <= 0) return { applied: false as const, reason: "NOT_APPLICABLE" as const };

      const tax = calculateTax({}, quote.subtotalCents - discountCents);
      const totalCents = quote.subtotalCents - discountCents + tax.taxCents;
      await tx.customerPriceQuote.update({
        where: { id: quote.id },
        data: { promotionId: promotion.id, discountCents, taxCents: tax.taxCents, totalCents },
      });
      return { applied: true as const, code, discountCents, totalCents, taxCents: tax.taxCents };
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable }
  );
}

/**
 * Inside the booking-creation transaction: records the use of the code that
 * discounted this quote. Re-checks the limits at the last moment (two tabs,
 * a code that ran out meanwhile) and throws PromotionUnavailableError, which
 * aborts the booking before any Stripe capture.
 */
export async function recordPromotionRedemption(
  tx: Prisma.TransactionClient,
  params: { customerPriceQuote: { id: string; promotionId: string | null; discountCents: number }; bookingId: string; userId: string; now?: Date }
): Promise<void> {
  const { customerPriceQuote } = params;
  if (!customerPriceQuote.promotionId || customerPriceQuote.discountCents <= 0) return;
  const promotion = await tx.promotion.findUnique({ where: { id: customerPriceQuote.promotionId } });
  // Deleted by an admin after the price was shown: stop before any capture.
  if (!promotion || (promotion.restrictedToUserId && promotion.restrictedToUserId !== params.userId)) throw new PromotionUnavailableError("NOT_FOUND");
  const now = params.now ?? new Date();
  if (promotion.maxRedemptions != null) {
    const used = await tx.promotionRedemption.count({ where: { promotionId: promotion.id } });
    if (used >= promotion.maxRedemptions) throw new PromotionUnavailableError("EXHAUSTED");
  }
  if (promotion.endsAt && promotion.endsAt <= now) throw new PromotionUnavailableError("EXPIRED");
  try {
    await tx.promotionRedemption.create({
      data: {
        promotionId: promotion.id,
        userId: params.userId,
        customerPriceQuoteId: customerPriceQuote.id,
        bookingId: params.bookingId,
        discountCents: customerPriceQuote.discountCents,
      },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") throw new PromotionUnavailableError("ALREADY_USED");
    throw error;
  }
}

// ── Admin ────────────────────────────────────────────────────────────────

export async function listPromotionsWithStats() {
  // Personal referral codes are followed on /admin/referrals, not here.
  const promotions = await db.promotion.findMany({ where: { restrictedToUserId: null }, orderBy: { createdAt: "desc" } });
  const stats = await db.promotionRedemption.groupBy({ by: ["promotionId"], _count: true, _sum: { discountCents: true } });
  return promotions.map((promotion) => {
    const row = stats.find((s) => s.promotionId === promotion.id);
    return { ...promotion, redemptions: row?._count ?? 0, totalDiscountCents: row?._sum.discountCents ?? 0 };
  });
}

export interface CreatePromotionInput {
  code: string;
  name: string;
  discountType: "AMOUNT" | "PERCENT";
  discountValue: number;
  maxDiscountCents?: number | null;
  firstBookingOnly: boolean;
  maxRedemptions?: number | null;
  startsAt?: Date | null;
  endsAt?: Date | null;
}

/** Shared rules for creating and editing a code. Returns an error key, or null. */
function validatePromotionInput(input: CreatePromotionInput): string | null {
  if (!normalizePromoCode(input.code)) return "invalidCode";
  if (!input.name.trim()) return "invalidName";
  if (input.discountType === "AMOUNT" && (input.discountValue < 100 || input.discountValue > 20000)) return "invalidAmount";
  if (input.discountType === "PERCENT" && (input.discountValue < 1 || input.discountValue > 100)) return "invalidPercent";
  if (input.endsAt && input.startsAt && input.endsAt <= input.startsAt) return "invalidDates";
  return null;
}

export async function createPromotion(adminUserId: string, input: CreatePromotionInput): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const invalid = validatePromotionInput(input);
  if (invalid) return { ok: false, error: invalid };
  const code = normalizePromoCode(input.code) as string;
  if (await db.promotion.findUnique({ where: { code }, select: { id: true } })) return { ok: false, error: "codeExists" };
  const promotion = await db.promotion.create({
    data: {
      code,
      name: input.name.trim().slice(0, 120),
      discountType: input.discountType,
      discountValue: input.discountValue,
      maxDiscountCents: input.discountType === "PERCENT" ? input.maxDiscountCents ?? null : null,
      firstBookingOnly: input.firstBookingOnly,
      maxRedemptions: input.maxRedemptions ?? null,
      startsAt: input.startsAt ?? new Date(),
      endsAt: input.endsAt ?? null,
      createdByUserId: adminUserId,
    },
  });
  await writeAuditLog({ actorUserId: adminUserId, action: "promotion.created", entityType: "Promotion", entityId: promotion.id, metadata: { code } });
  return { ok: true, id: promotion.id };
}

/**
 * Edits a code. Every setting can change; the code itself only while nobody
 * has used it (the redemption history keeps the code customers saw).
 * Sessions already paid keep the discount they got.
 */
export async function updatePromotion(adminUserId: string, promotionId: string, input: CreatePromotionInput): Promise<{ ok: true } | { ok: false; error: string }> {
  const current = await db.promotion.findUnique({ where: { id: promotionId }, select: { code: true, _count: { select: { redemptions: true } } } });
  if (!current) return { ok: false, error: "notFound" };
  const invalid = validatePromotionInput(input);
  if (invalid) return { ok: false, error: invalid };
  const code = normalizePromoCode(input.code) as string;
  if (code !== current.code) {
    if (current._count.redemptions > 0) return { ok: false, error: "codeLocked" };
    if (await db.promotion.findUnique({ where: { code }, select: { id: true } })) return { ok: false, error: "codeExists" };
  }
  await db.promotion.update({
    where: { id: promotionId },
    data: {
      code,
      name: input.name.trim().slice(0, 120),
      discountType: input.discountType,
      discountValue: input.discountValue,
      maxDiscountCents: input.discountType === "PERCENT" ? input.maxDiscountCents ?? null : null,
      firstBookingOnly: input.firstBookingOnly,
      maxRedemptions: input.maxRedemptions ?? null,
      ...(input.startsAt ? { startsAt: input.startsAt } : {}),
      endsAt: input.endsAt ?? null,
    },
  });
  await writeAuditLog({ actorUserId: adminUserId, action: "promotion.updated", entityType: "Promotion", entityId: promotionId, metadata: { code } });
  return { ok: true };
}

/**
 * Deletes a code that was never used. A used code is kept (deactivate it
 * instead): its redemptions are the record of discounts actually granted.
 */
export async function deletePromotion(adminUserId: string, promotionId: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const current = await db.promotion.findUnique({ where: { id: promotionId }, select: { code: true, _count: { select: { redemptions: true } } } });
  if (!current) return { ok: false, error: "notFound" };
  if (current._count.redemptions > 0) return { ok: false, error: "usedCannotDelete" };
  await db.promotion.delete({ where: { id: promotionId } });
  await writeAuditLog({ actorUserId: adminUserId, action: "promotion.deleted", entityType: "Promotion", entityId: promotionId, metadata: { code: current.code } });
  return { ok: true };
}

export async function setPromotionActive(adminUserId: string, promotionId: string, isActive: boolean): Promise<void> {
  await db.promotion.update({ where: { id: promotionId }, data: { isActive } });
  await writeAuditLog({ actorUserId: adminUserId, action: isActive ? "promotion.activated" : "promotion.deactivated", entityType: "Promotion", entityId: promotionId });
}

// ── Banners ──────────────────────────────────────────────────────────────

export const BANNER_PLACEMENTS = ["HOME", "TUTOR_LANDING"] as const;
export type BannerPlacement = (typeof BANNER_PLACEMENTS)[number];

export async function getSiteBanner(placement: BannerPlacement) {
  return db.siteBanner.findUnique({ where: { placement } });
}

/** The banner to show now, or null (inactive, outside its dates, or missing). Never throws. */
export async function getActiveSiteBanner(placement: BannerPlacement, now = new Date()) {
  try {
    const banner = await db.siteBanner.findUnique({ where: { placement } });
    if (!banner || !banner.isActive) return null;
    if (banner.startsAt && banner.startsAt > now) return null;
    if (banner.endsAt && banner.endsAt <= now) return null;
    return banner;
  } catch {
    return null;
  }
}

export interface SiteBannerInput {
  messageFr: string;
  messageEn: string;
  ctaLabelFr?: string | null;
  ctaLabelEn?: string | null;
  ctaHref?: string | null;
  promoCode?: string | null;
  isActive: boolean;
  startsAt?: Date | null;
  endsAt?: Date | null;
}

export async function saveSiteBanner(adminUserId: string, placement: BannerPlacement, input: SiteBannerInput): Promise<{ ok: true } | { ok: false; error: string }> {
  const messageFr = input.messageFr.trim().slice(0, 200);
  const messageEn = input.messageEn.trim().slice(0, 200);
  if (!messageFr || !messageEn) return { ok: false, error: "messageRequired" };
  // Internal links only (a path like /find-tutors): a banner never sends visitors off-site.
  const ctaHref = input.ctaHref?.trim() || null;
  if (ctaHref && !/^\/[A-Za-z0-9/_?=&.-]*$/.test(ctaHref)) return { ok: false, error: "invalidLink" };
  const promoCode = input.promoCode ? normalizePromoCode(input.promoCode) : null;
  if (input.promoCode && !promoCode) return { ok: false, error: "invalidCode" };
  const data = {
    messageFr,
    messageEn,
    ctaLabelFr: input.ctaLabelFr?.trim().slice(0, 40) || null,
    ctaLabelEn: input.ctaLabelEn?.trim().slice(0, 40) || null,
    ctaHref,
    promoCode,
    isActive: input.isActive,
    startsAt: input.startsAt ?? null,
    endsAt: input.endsAt ?? null,
    updatedByUserId: adminUserId,
  };
  await db.siteBanner.upsert({ where: { placement }, create: { placement, ...data }, update: data });
  await writeAuditLog({ actorUserId: adminUserId, action: "site_banner.saved", entityType: "SiteBanner", entityId: placement, metadata: { isActive: input.isActive } });
  return { ok: true };
}
