import "@/test-support/useVerifiedTestDatabase"; // must precede @/lib/db
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { randomUUID } from "crypto";

// REFERRAL1 — the referral lifecycle against a real database, Stripe mocked:
// invite → signup → approved → 3 sessions → bonus due → one admin click pays
// exactly once.

const transfersCreate = vi.fn();
vi.mock("@/lib/stripe", () => ({ getStripeClient: () => ({ transfers: { create: transfersCreate } }) }));

const { db } = await import("@/lib/db");
const { advanceReferrals, attachReferralOnSignup, inviteColleague, payReferralBonus, TUTOR_REFERRAL_QUALIFYING_SESSIONS } = await import("./tutorReferrals");

const RUN = randomUUID().slice(0, 8);
const userIds: string[] = [];
const tutorProfileIds: string[] = [];
const bookingIds: string[] = [];
const referralIds: string[] = [];
let subjectId = "";
let studentProfileId = "";
let adminId = "";

async function newTutor(status: "APPROVED" | "DRAFT", connect = false) {
  const user = await db.user.create({ data: { email: `ref-it-${RUN}-${randomUUID()}@futuretutor.test`, role: "TUTOR", name: `Tutor ${RUN}` } });
  userIds.push(user.id);
  const profile = await db.tutorProfile.create({
    data: { userId: user.id, slug: `ref-it-${randomUUID()}`, applicationStatus: status, ...(connect ? { stripeConnectStatus: "ACTIVE", stripeConnectAccountId: `acct_test_${RUN}` } : {}) },
  });
  tutorProfileIds.push(profile.id);
  return { userId: user.id, profileId: profile.id, email: user.email };
}

beforeAll(async () => {
  subjectId = (await db.subject.create({ data: { slug: `ref-it-${RUN}`, sortOrder: 999 } })).id;
  const studentUser = await db.user.create({ data: { email: `ref-it-student-${RUN}@futuretutor.test`, role: "STUDENT" } });
  userIds.push(studentUser.id);
  studentProfileId = (await db.studentProfile.create({ data: { userId: studentUser.id, firstName: "S", lastName: "T", managementMode: "SELF_MANAGED" } })).id;
  adminId = (await db.user.create({ data: { email: `ref-it-admin-${RUN}@futuretutor.test`, role: "SUPER_ADMIN" } })).id;
  userIds.push(adminId);
});

beforeEach(() => {
  transfersCreate.mockReset();
  transfersCreate.mockResolvedValue({ id: `tr_test_${randomUUID()}` });
});

afterAll(async () => {
  await db.adminAlertNotification.deleteMany({ where: { dedupeKey: { in: referralIds.map((id) => `referralBonus:${id}`) } } });
  await db.notification.deleteMany({ where: { OR: [{ userId: { in: userIds } }, ...referralIds.map((id) => ({ dedupeKey: { startsWith: `admin_alert:referralBonus:${id}:` } }))] } });
  await db.auditLog.deleteMany({ where: { OR: [{ entityId: { in: referralIds } }, { actorUserId: { in: userIds } }] } });
  await db.tutorReferral.deleteMany({ where: { id: { in: referralIds } } });
  await db.booking.deleteMany({ where: { id: { in: bookingIds } } });
  await db.tutorProfile.deleteMany({ where: { id: { in: tutorProfileIds } } });
  await db.studentProfile.deleteMany({ where: { id: studentProfileId } });
  await db.user.deleteMany({ where: { id: { in: userIds } } });
  await db.subject.delete({ where: { id: subjectId } });
});

describe("REFERRAL1 — tutor referrals", () => {
  it("only approved tutors invite, once per email, never an existing account or themselves", async () => {
    const draft = await newTutor("DRAFT");
    expect(await inviteColleague({ referrerUserId: draft.userId, rawEmail: "x@example.com", locale: "fr", baseUrl: "https://futuretutor.test" })).toEqual({ ok: false, error: "notApproved" });
    const referrer = await newTutor("APPROVED");
    expect(await inviteColleague({ referrerUserId: referrer.userId, rawEmail: referrer.email, locale: "fr", baseUrl: "https://futuretutor.test" })).toEqual({ ok: false, error: "self" });
    expect(await inviteColleague({ referrerUserId: referrer.userId, rawEmail: draft.email, locale: "fr", baseUrl: "https://futuretutor.test" })).toEqual({ ok: false, error: "alreadyUser" });
    expect(await inviteColleague({ referrerUserId: referrer.userId, rawEmail: "not-an-email", locale: "fr", baseUrl: "https://futuretutor.test" })).toEqual({ ok: false, error: "invalidEmail" });
  });

  it("follows the whole lifecycle and pays the bonus exactly once, only on the admin's click", async () => {
    const referrer = await newTutor("APPROVED", true);
    const inviteeEmail = `ref-it-invitee-${RUN}@futuretutor.test`;
    expect(await inviteColleague({ referrerUserId: referrer.userId, rawEmail: inviteeEmail.toUpperCase(), locale: "fr", baseUrl: "https://futuretutor.test" })).toEqual({ ok: true });
    expect(await inviteColleague({ referrerUserId: referrer.userId, rawEmail: inviteeEmail, locale: "fr", baseUrl: "https://futuretutor.test" })).toEqual({ ok: false, error: "alreadyInvited" });
    const referral = await db.tutorReferral.findUniqueOrThrow({ where: { inviteeEmail } });
    referralIds.push(referral.id);

    // The invitee signs up from the link (token), as a tutor.
    const inviteeUser = await db.user.create({ data: { email: inviteeEmail, role: "TUTOR", name: "Invited Tutor" } });
    userIds.push(inviteeUser.id);
    const inviteeProfile = await db.tutorProfile.create({ data: { userId: inviteeUser.id, slug: `ref-it-inv-${randomUUID()}` } });
    tutorProfileIds.push(inviteeProfile.id);
    await attachReferralOnSignup({ userId: inviteeUser.id, email: inviteeEmail, token: referral.token });
    expect(await db.tutorReferral.findUniqueOrThrow({ where: { id: referral.id } })).toMatchObject({ status: "SIGNED_UP", inviteeTutorProfileId: inviteeProfile.id });

    // Not qualified before approval and sessions: no payout possible.
    expect(await payReferralBonus(adminId, referral.id)).toEqual({ ok: false, error: "notQualified" });

    await db.tutorProfile.update({ where: { id: inviteeProfile.id }, data: { applicationStatus: "APPROVED" } });
    await advanceReferrals();
    expect((await db.tutorReferral.findUniqueOrThrow({ where: { id: referral.id } })).status).toBe("APPROVED");

    for (let i = 0; i < TUTOR_REFERRAL_QUALIFYING_SESSIONS; i += 1) {
      const start = new Date(Date.now() - (i + 2) * 24 * 3600_000);
      const booking = await db.booking.create({
        data: { studentProfileId, tutorProfileId: inviteeProfile.id, subjectId, startAt: start, endAt: new Date(start.getTime() + 3600_000), timezone: "America/Edmonton", mode: "ONLINE", platformFeeCentsSnapshot: 0, totalCents: 4600, status: "COMPLETED" },
      });
      bookingIds.push(booking.id);
    }
    expect(await advanceReferrals()).toMatchObject({ qualified: 1 });
    expect((await db.tutorReferral.findUniqueOrThrow({ where: { id: referral.id } })).status).toBe("QUALIFIED");
    expect(transfersCreate).not.toHaveBeenCalled(); // never automatic

    // Two clicks at once: exactly one Stripe transfer.
    const [a, b] = await Promise.all([payReferralBonus(adminId, referral.id), payReferralBonus(adminId, referral.id)]);
    expect([a.ok, b.ok].filter(Boolean)).toHaveLength(1);
    expect(transfersCreate).toHaveBeenCalledTimes(1);
    expect(transfersCreate.mock.calls[0][0]).toMatchObject({ amount: 2500, currency: "cad", destination: `acct_test_${RUN}` });
    expect(transfersCreate.mock.calls[0][1]).toEqual({ idempotencyKey: `referral-bonus:${referral.id}` });
    const paid = await db.tutorReferral.findUniqueOrThrow({ where: { id: referral.id } });
    expect(paid).toMatchObject({ status: "REWARDED", rewardPaidByUserId: adminId });
    expect(await payReferralBonus(adminId, referral.id)).toEqual({ ok: false, error: "notQualified" });
  });

  it("a failed transfer leaves the bonus due (with the reason) and payable again", async () => {
    const referrer = await newTutor("APPROVED", true);
    const referral = await db.tutorReferral.create({ data: { referrerTutorProfileId: referrer.profileId, inviteeEmail: `ref-it-fail-${RUN}@futuretutor.test`, token: randomUUID().replace(/-/g, ""), status: "QUALIFIED", qualifiedAt: new Date() } });
    referralIds.push(referral.id);
    transfersCreate.mockRejectedValueOnce(new Error("Insufficient funds in your Stripe balance"));
    expect(await payReferralBonus(adminId, referral.id)).toMatchObject({ ok: false, error: "transferFailed" });
    expect(await db.tutorReferral.findUniqueOrThrow({ where: { id: referral.id } })).toMatchObject({ status: "QUALIFIED", rewardPayoutState: null, rewardFailureReason: "Insufficient funds in your Stripe balance" });
    expect(await payReferralBonus(adminId, referral.id)).toEqual({ ok: true });
  });

  it("refuses to pay a referrer whose payout account isn't active", async () => {
    const referrer = await newTutor("APPROVED", false);
    const referral = await db.tutorReferral.create({ data: { referrerTutorProfileId: referrer.profileId, inviteeEmail: `ref-it-noconnect-${RUN}@futuretutor.test`, token: randomUUID().replace(/-/g, ""), status: "QUALIFIED", qualifiedAt: new Date() } });
    referralIds.push(referral.id);
    expect(await payReferralBonus(adminId, referral.id)).toEqual({ ok: false, error: "connectNotReady" });
    expect(transfersCreate).not.toHaveBeenCalled();
  });
});
