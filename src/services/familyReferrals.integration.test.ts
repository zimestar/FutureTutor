import "@/test-support/useVerifiedTestDatabase"; // must precede @/lib/db
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { randomUUID } from "crypto";

// FAMILY-REFERRAL1 — families invite families, against a real database:
// link → signup → personal welcome code (nobody else can use it) → first
// completed paid session → personal thank-you code for the referrer, once.

const { db } = await import("@/lib/db");
const { attachFamilyReferralOnSignup, advanceFamilyReferrals, getOrCreateFamilyReferralCode, FAMILY_REFERRAL_REWARD_CENTS, FAMILY_REFERRAL_WELCOME_CENTS } = await import("./familyReferrals");
const { createCustomerPriceQuote } = await import("./customerPricing");
const { applyPromotionToQuote } = await import("./promotions");

const RUN = randomUUID().slice(0, 8);
const userIds: string[] = [];
const studentProfileIds: string[] = [];
const quoteIds: string[] = [];
const paymentIds: string[] = [];
const bookingIds: string[] = [];
const tutorProfileIds: string[] = [];
let subjectId = "";

async function newUser(role: "PARENT" | "STUDENT" | "TUTOR", label: string) {
  const user = await db.user.create({ data: { email: `famref-${RUN}-${label}@futuretutor.test`, role, name: `${label} Family` } });
  userIds.push(user.id);
  return user;
}

async function newQuote(payerUserId: string) {
  const student = await db.studentProfile.create({ data: { firstName: "Kid", lastName: "Test", dateOfBirth: new Date("2014-01-01T00:00:00Z"), managementMode: "GUARDIAN_MANAGED" } });
  studentProfileIds.push(student.id);
  const quote = await createCustomerPriceQuote(
    { createdByUserId: payerUserId, studentProfileId: student.id, subjectId, academicLevelId: null, tutoringMode: "ONLINE", durationMinutes: 60, requestedStartAt: new Date(Date.now() + 30 * 86400000) },
    db
  );
  quoteIds.push(quote.id);
  return { quote, studentProfileId: student.id };
}

beforeAll(async () => {
  subjectId = (await db.subject.create({ data: { slug: `famref-${RUN}`, sortOrder: 999 } })).id;
  if (!(await db.marketplacePricingSettings.findFirst())) await db.marketplacePricingSettings.create({ data: {} });
  await db.customerBasePriceRule.create({ data: { subjectId, baseDurationMinutes: 60, basePriceCents: 4600, pricingVersion: "CUSTOMER_PRICING_V1" } });
});

afterAll(async () => {
  const referrals = await db.familyReferral.findMany({ where: { OR: [{ referrerUserId: { in: userIds } }, { refereeUserId: { in: userIds } }] } });
  const promotionIds = referrals.flatMap((r) => [r.welcomePromotionId, r.rewardPromotionId]).filter((v): v is string => Boolean(v));
  await db.notification.deleteMany({ where: { userId: { in: userIds } } });
  await db.auditLog.deleteMany({ where: { OR: [{ entityId: { in: referrals.map((r) => r.id) } }, { actorUserId: { in: userIds } }] } });
  await db.booking.deleteMany({ where: { id: { in: bookingIds } } });
  await db.payment.deleteMany({ where: { id: { in: paymentIds } } });
  await db.promotionRedemption.deleteMany({ where: { promotionId: { in: promotionIds } } });
  await db.customerPriceQuote.deleteMany({ where: { id: { in: quoteIds } } });
  await db.familyReferral.deleteMany({ where: { id: { in: referrals.map((r) => r.id) } } });
  await db.promotion.deleteMany({ where: { id: { in: promotionIds } } });
  await db.familyReferralLink.deleteMany({ where: { userId: { in: userIds } } });
  await db.customerBasePriceRule.deleteMany({ where: { subjectId } });
  await db.tutorProfile.deleteMany({ where: { id: { in: tutorProfileIds } } });
  await db.studentProfile.deleteMany({ where: { id: { in: studentProfileIds } } });
  await db.user.deleteMany({ where: { id: { in: userIds } } });
  await db.subject.delete({ where: { id: subjectId } });
});

describe("FAMILY-REFERRAL1 — family referrals", () => {
  it("gives each family one stable link code", async () => {
    const parent = await newUser("PARENT", "stable");
    const a = await getOrCreateFamilyReferralCode(parent.id);
    const b = await getOrCreateFamilyReferralCode(parent.id);
    expect(a).toBe(b);
    expect(a).toMatch(/^[A-Z0-9]{8}$/);
  });

  it("ignores self-referral, tutors, unknown codes", async () => {
    const parent = await newUser("PARENT", "self");
    const code = await getOrCreateFamilyReferralCode(parent.id);
    await attachFamilyReferralOnSignup({ userId: parent.id, role: "PARENT", rawCode: code, locale: "fr" });
    const tutor = await newUser("TUTOR", "tutor");
    await attachFamilyReferralOnSignup({ userId: tutor.id, role: "TUTOR", rawCode: code, locale: "fr" });
    const other = await newUser("PARENT", "unknown");
    await attachFamilyReferralOnSignup({ userId: other.id, role: "PARENT", rawCode: "ZZZZZZZZ", locale: "fr" });
    expect(await db.familyReferral.count({ where: { refereeUserId: { in: [parent.id, tutor.id, other.id] } } })).toBe(0);
  });

  it("welcome code for the new family only; thank-you code to the referrer once the first session is done", async () => {
    const referrer = await newUser("PARENT", "referrer");
    const code = await getOrCreateFamilyReferralCode(referrer.id);
    const referee = await newUser("PARENT", "referee");
    await attachFamilyReferralOnSignup({ userId: referee.id, role: "PARENT", rawCode: code.toLowerCase(), locale: "fr" });
    const referral = await db.familyReferral.findUniqueOrThrow({ where: { refereeUserId: referee.id } });
    expect(referral).toMatchObject({ referrerUserId: referrer.id, status: "SIGNED_UP" });
    const welcome = await db.promotion.findUniqueOrThrow({ where: { id: referral.welcomePromotionId as string } });
    expect(welcome).toMatchObject({ restrictedToUserId: referee.id, discountValue: FAMILY_REFERRAL_WELCOME_CENTS, firstBookingOnly: true, maxRedemptions: 1 });
    expect(welcome.code).toMatch(/^BIENVENUE-[A-Z0-9]{6}$/);

    // Nobody else can use the personal code.
    const stranger = await newUser("PARENT", "stranger");
    const strangerQuote = await newQuote(stranger.id);
    expect(await applyPromotionToQuote({ customerPriceQuoteId: strangerQuote.quote.id, tutorPayoutCents: 3000, rawCode: welcome.code, userId: stranger.id })).toEqual({ applied: false, reason: "NOT_FOUND" });
    // The new family can.
    const refereeQuote = await newQuote(referee.id);
    const applied = await applyPromotionToQuote({ customerPriceQuoteId: refereeQuote.quote.id, tutorPayoutCents: 3000, rawCode: welcome.code, userId: referee.id });
    expect(applied).toMatchObject({ applied: true, discountCents: FAMILY_REFERRAL_WELCOME_CENTS });

    // No completed session yet: nothing for the referrer.
    expect(await advanceFamilyReferrals({ referrerUserId: referrer.id })).toEqual({ qualified: 0 });

    // First session completed and paid by the new family.
    const tutorUser = await newUser("TUTOR", "tutor2");
    const tutorProfile = await db.tutorProfile.create({ data: { userId: tutorUser.id, slug: `famref-${randomUUID()}` } });
    tutorProfileIds.push(tutorProfile.id);
    const start = new Date(Date.now() - 2 * 86400000);
    const booking = await db.booking.create({
      data: { studentProfileId: refereeQuote.studentProfileId, tutorProfileId: tutorProfile.id, subjectId, startAt: start, endAt: new Date(start.getTime() + 3600_000), timezone: "America/Edmonton", mode: "ONLINE", platformFeeCentsSnapshot: 0, totalCents: 4600, status: "COMPLETED" },
    });
    bookingIds.push(booking.id);
    const payment = await db.payment.create({
      data: { customerPriceQuoteId: refereeQuote.quote.id, payerUserId: referee.id, amountCents: 4600, status: "CAPTURED", capturedAt: new Date(), stripePaymentIntentId: `pi_test_${randomUUID()}`, bookingId: booking.id },
    });
    paymentIds.push(payment.id);

    const [a, b] = await Promise.all([advanceFamilyReferrals({ referrerUserId: referrer.id }), advanceFamilyReferrals({ referrerUserId: referrer.id })]);
    expect(a.qualified + b.qualified).toBe(1);
    const done = await db.familyReferral.findUniqueOrThrow({ where: { id: referral.id } });
    expect(done.status).toBe("QUALIFIED");
    const reward = await db.promotion.findUniqueOrThrow({ where: { id: done.rewardPromotionId as string } });
    expect(reward).toMatchObject({ restrictedToUserId: referrer.id, discountValue: FAMILY_REFERRAL_REWARD_CENTS, firstBookingOnly: false, maxRedemptions: 1 });
    expect(await db.notification.count({ where: { userId: referrer.id, type: "family_referral.rewarded" } })).toBe(1);

    // A second signup with the same account is impossible (one referral per family).
    await attachFamilyReferralOnSignup({ userId: referee.id, role: "PARENT", rawCode: code, locale: "fr" });
    expect(await db.familyReferral.count({ where: { refereeUserId: referee.id } })).toBe(1);
  });

  it("keeps personal codes out of the admin promotions list", async () => {
    const { listPromotionsWithStats } = await import("./promotions");
    const list = await listPromotionsWithStats();
    expect(list.every((p) => p.restrictedToUserId === null)).toBe(true);
  });
});
