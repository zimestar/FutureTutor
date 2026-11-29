import "@/test-support/useVerifiedTestDatabase"; // must precede @/lib/db
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { randomUUID } from "crypto";
import { db } from "@/lib/db";
import { createCustomerPriceQuote } from "@/services/customerPricing";
import { applyPromotionToQuote, cappedDiscountCents, deletePromotion, normalizePromoCode, PromotionUnavailableError, rawDiscountCents, recordPromotionRedemption, updatePromotion } from "./promotions";

// PROMO1 — promotional codes against a real database: the discount lands on
// the quote (the amount Stripe will charge), never below the platform's
// minimum margin, once per account, first paid session only when required.

const RUN = randomUUID().slice(0, 8);
let subjectId = "";
let minimumSpread = 0;
const userIds: string[] = [];
const quoteIds: string[] = [];
const promotionIds: string[] = [];
const paymentIds: string[] = [];

async function newFamily() {
  const user = await db.user.create({ data: { email: `promo-it-${RUN}-${randomUUID()}@futuretutor.test`, role: "STUDENT" } });
  userIds.push(user.id);
  const student = await db.studentProfile.create({ data: { userId: user.id, firstName: "Promo", lastName: "Test", managementMode: "SELF_MANAGED" } });
  return { userId: user.id, studentProfileId: student.id };
}

async function newQuote(family: { userId: string; studentProfileId: string }) {
  const quote = await createCustomerPriceQuote({
    createdByUserId: family.userId,
    studentProfileId: family.studentProfileId,
    subjectId,
    academicLevelId: null,
    tutoringMode: "ONLINE",
    durationMinutes: 60,
    requestedStartAt: new Date(Date.now() + 10 * 24 * 3600_000),
  });
  quoteIds.push(quote.id);
  return quote;
}

async function newPromotion(data: Partial<{ code: string; discountType: "AMOUNT" | "PERCENT"; discountValue: number; firstBookingOnly: boolean; isActive: boolean; endsAt: Date; maxRedemptions: number }>) {
  const promotion = await db.promotion.create({
    data: { code: data.code ?? `IT${RUN}${promotionIds.length}`.toUpperCase(), name: "Test", discountType: data.discountType ?? "AMOUNT", discountValue: data.discountValue ?? 1000, firstBookingOnly: data.firstBookingOnly ?? true, isActive: data.isActive ?? true, endsAt: data.endsAt, maxRedemptions: data.maxRedemptions },
  });
  promotionIds.push(promotion.id);
  return promotion;
}

beforeAll(async () => {
  subjectId = (await db.subject.create({ data: { slug: `promo-it-${RUN}`, sortOrder: 999 } })).id;
  if (!(await db.marketplacePricingSettings.findFirst())) await db.marketplacePricingSettings.create({ data: {} });
  minimumSpread = (await db.marketplacePricingSettings.findFirstOrThrow()).minimumGrossSpreadCents;
  await db.customerBasePriceRule.create({ data: { subjectId, academicLevelId: null, baseDurationMinutes: 60, basePriceCents: 10000, pricingVersion: "CUSTOMER_PRICING_V1" } });
});

afterAll(async () => {
  await db.promotionRedemption.deleteMany({ where: { promotionId: { in: promotionIds } } });
  await db.payment.deleteMany({ where: { id: { in: paymentIds } } });
  await db.customerPriceQuote.deleteMany({ where: { id: { in: quoteIds } } });
  await db.promotion.deleteMany({ where: { id: { in: promotionIds } } });
  await db.studentProfile.deleteMany({ where: { userId: { in: userIds } } });
  await db.auditLog.deleteMany({ where: { actorUserId: { in: userIds } } });
  await db.user.deleteMany({ where: { id: { in: userIds } } });
  await db.customerBasePriceRule.deleteMany({ where: { subjectId } });
  await db.subject.delete({ where: { id: subjectId } });
});

describe("PROMO1 — discount arithmetic", () => {
  it("never lets a discount cut into the minimum margin or below zero", () => {
    expect(rawDiscountCents({ discountType: "AMOUNT", discountValue: 1000, maxDiscountCents: null }, 4600)).toBe(1000);
    expect(rawDiscountCents({ discountType: "PERCENT", discountValue: 20, maxDiscountCents: 500 }, 4600)).toBe(500);
    // 46 $ session, tutor 28 $, 5 $ floor → at most 13 $ of discount.
    expect(cappedDiscountCents({ raw: 2000, subtotalCents: 4600, tutorPayoutCents: 2800, minimumGrossSpreadCents: 500 })).toBe(1300);
    expect(cappedDiscountCents({ raw: 1000, subtotalCents: 4600, tutorPayoutCents: 2800, minimumGrossSpreadCents: 500 })).toBe(1000);
    expect(cappedDiscountCents({ raw: 1000, subtotalCents: 3000, tutorPayoutCents: 2800, minimumGrossSpreadCents: 500 })).toBe(0);
    expect(normalizePromoCode(" bienvenue10 ")).toBe("BIENVENUE10");
    expect(normalizePromoCode("a")).toBeNull();
    expect(normalizePromoCode("<script>")).toBeNull();
  });
});

describe("PROMO1 — codes on real quotes", () => {
  it("discounts the quote total (what Stripe charges) and records one use per account", async () => {
    const promotion = await newPromotion({ discountValue: 1000 });
    const family = await newFamily();
    const quote = await newQuote(family);
    const result = await applyPromotionToQuote({ customerPriceQuoteId: quote.id, tutorPayoutCents: 6000, rawCode: promotion.code.toLowerCase(), userId: family.userId });
    expect(result).toMatchObject({ applied: true, discountCents: 1000, totalCents: quote.subtotalCents - 1000 });
    const stored = await db.customerPriceQuote.findUniqueOrThrow({ where: { id: quote.id } });
    expect(stored).toMatchObject({ promotionId: promotion.id, discountCents: 1000, totalCents: quote.subtotalCents - 1000, subtotalCents: quote.subtotalCents });

    // A quote can carry only one code.
    expect(await applyPromotionToQuote({ customerPriceQuoteId: quote.id, tutorPayoutCents: 6000, rawCode: promotion.code, userId: family.userId })).toEqual({ applied: false, reason: "NOT_APPLICABLE" });

    await db.$transaction((tx) => recordPromotionRedemption(tx, { customerPriceQuote: stored, bookingId: `booking-${randomUUID()}`, userId: family.userId }));
    const second = await newQuote(family);
    expect(await applyPromotionToQuote({ customerPriceQuoteId: second.id, tutorPayoutCents: 6000, rawCode: promotion.code, userId: family.userId })).toEqual({ applied: false, reason: "ALREADY_USED" });
    // Two tabs racing: the booking transaction refuses the second use.
    await expect(db.$transaction((tx) => recordPromotionRedemption(tx, { customerPriceQuote: { id: second.id, promotionId: promotion.id, discountCents: 1000 }, bookingId: `booking-${randomUUID()}`, userId: family.userId }))).rejects.toBeInstanceOf(PromotionUnavailableError);
  });

  it("caps the discount to keep the platform's minimum margin", async () => {
    const promotion = await newPromotion({ discountValue: 1000 });
    const family = await newFamily();
    const quote = await newQuote(family);
    const payout = quote.subtotalCents - minimumSpread - 300; // only 3 $ of headroom
    const result = await applyPromotionToQuote({ customerPriceQuoteId: quote.id, tutorPayoutCents: payout, rawCode: promotion.code, userId: family.userId });
    expect(result).toMatchObject({ applied: true, discountCents: 300, totalCents: quote.subtotalCents - 300 });

    const noRoom = await newQuote(await newFamily());
    const family3 = await db.customerPriceQuote.findUniqueOrThrow({ where: { id: noRoom.id } });
    expect(await applyPromotionToQuote({ customerPriceQuoteId: noRoom.id, tutorPayoutCents: noRoom.subtotalCents - minimumSpread, rawCode: promotion.code, userId: family3.createdByUserId })).toEqual({ applied: false, reason: "NOT_APPLICABLE" });
  });

  it("refuses expired, inactive, used-up and first-session codes, keeping the full price", async () => {
    const family = await newFamily();
    const expired = await newPromotion({ endsAt: new Date(Date.now() - 1000) });
    const inactive = await newPromotion({ isActive: false });
    const quote = await newQuote(family);
    expect(await applyPromotionToQuote({ customerPriceQuoteId: quote.id, tutorPayoutCents: 6000, rawCode: expired.code, userId: family.userId })).toEqual({ applied: false, reason: "EXPIRED" });
    expect(await applyPromotionToQuote({ customerPriceQuoteId: quote.id, tutorPayoutCents: 6000, rawCode: inactive.code, userId: family.userId })).toEqual({ applied: false, reason: "INACTIVE" });
    expect(await applyPromotionToQuote({ customerPriceQuoteId: quote.id, tutorPayoutCents: 6000, rawCode: "NOPE-DOES-NOT-EXIST", userId: family.userId })).toEqual({ applied: false, reason: "NOT_FOUND" });
    expect((await db.customerPriceQuote.findUniqueOrThrow({ where: { id: quote.id } })).totalCents).toBe(quote.totalCents);

    // A family who already paid for a session cannot use a first-session code.
    const welcome = await newPromotion({ firstBookingOnly: true });
    const paidQuote = await newQuote(family);
    const payment = await db.payment.create({ data: { id: randomUUID(), customerPriceQuoteId: paidQuote.id, payerUserId: family.userId, amountCents: 10000, currency: "CAD", status: "CAPTURED", capturedAt: new Date() } });
    paymentIds.push(payment.id);
    expect(await applyPromotionToQuote({ customerPriceQuoteId: quote.id, tutorPayoutCents: 6000, rawCode: welcome.code, userId: family.userId })).toEqual({ applied: false, reason: "FIRST_BOOKING_ONLY" });

    // Another family's quote can never be discounted with my session.
    const stranger = await newFamily();
    const open = await newPromotion({ firstBookingOnly: false });
    expect(await applyPromotionToQuote({ customerPriceQuoteId: quote.id, tutorPayoutCents: 6000, rawCode: open.code, userId: stranger.userId })).toEqual({ applied: false, reason: "NOT_APPLICABLE" });
  });

  it("edits a code (renaming only while unused) and deletes only unused codes", async () => {
    const admin = await db.user.create({ data: { email: `promo-it-admin-${RUN}@futuretutor.test`, role: "SUPER_ADMIN" } });
    userIds.push(admin.id);
    const promotion = await newPromotion({ firstBookingOnly: true });
    const base = { code: promotion.code, name: "Renommé", discountType: "AMOUNT" as const, discountValue: 1500, firstBookingOnly: false, maxRedemptions: 5 };
    expect(await updatePromotion(admin.id, promotion.id, base)).toEqual({ ok: true });
    expect(await db.promotion.findUniqueOrThrow({ where: { id: promotion.id } })).toMatchObject({ name: "Renommé", discountValue: 1500, firstBookingOnly: false, maxRedemptions: 5 });
    const renamed = `${promotion.code}X`;
    expect(await updatePromotion(admin.id, promotion.id, { ...base, code: renamed })).toEqual({ ok: true });

    // Once used: cannot be renamed nor deleted (deactivate instead).
    const family = await newFamily();
    const quote = await newQuote(family);
    await applyPromotionToQuote({ customerPriceQuoteId: quote.id, tutorPayoutCents: 6000, rawCode: renamed, userId: family.userId });
    const stored = await db.customerPriceQuote.findUniqueOrThrow({ where: { id: quote.id } });
    await db.$transaction((tx) => recordPromotionRedemption(tx, { customerPriceQuote: stored, bookingId: `booking-${randomUUID()}`, userId: family.userId }));
    expect(await updatePromotion(admin.id, promotion.id, { ...base, code: "SOMETHINGELSE" })).toEqual({ ok: false, error: "codeLocked" });
    expect(await deletePromotion(admin.id, promotion.id)).toEqual({ ok: false, error: "usedCannotDelete" });

    const unused = await newPromotion({});
    expect(await deletePromotion(admin.id, unused.id)).toEqual({ ok: true });
    expect(await db.promotion.findUnique({ where: { id: unused.id } })).toBeNull();
    // A family still holding a quote with a deleted code is stopped before payment.
    await expect(db.$transaction((tx) => recordPromotionRedemption(tx, { customerPriceQuote: { id: `q-${randomUUID()}`, promotionId: unused.id, discountCents: 1000 }, bookingId: `booking-${randomUUID()}`, userId: family.userId }))).rejects.toBeInstanceOf(PromotionUnavailableError);
  });
});
