import "server-only";
import { randomBytes } from "crypto";
import { db } from "@/lib/db";
import { Prisma } from "@/generated/prisma/client";
import { notifyUser } from "@/lib/notify";
import { writeAuditLog } from "@/lib/audit";
import { emitAdminAlert, dispatchAdminAlertsAfterCommit } from "@/services/adminAlerts";
import { createReferralBonusTransfer } from "@/services/tutorTransfers";
import { renderEmailShell } from "@/lib/email/emailShell";
import { resolveSendAdminAlertEmail } from "@/lib/email/sendAdminAlertEmail";

/**
 * REFERRAL1 — tutors invite colleagues to become tutors.
 *
 * Lifecycle: INVITED (email sent) → SIGNED_UP (tutor account created from the
 * link, or with the invited email) → APPROVED (application approved) →
 * QUALIFIED (TUTOR_REFERRAL_QUALIFYING_SESSIONS completed sessions: bonus due,
 * admin alerted) → REWARDED (an administrator clicked "Pay": Stripe transfer
 * from the platform balance through tutorTransfers.ts, idempotent per
 * referral). The money never moves without that click.
 */

export const TUTOR_REFERRAL_QUALIFYING_SESSIONS = 3;
export const TUTOR_REFERRAL_BONUS_CENTS = 2500;
const MAX_INVITES_PER_30_DAYS = 10;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type InviteResult = { ok: true } | { ok: false; error: "notApproved" | "invalidEmail" | "self" | "alreadyUser" | "alreadyInvited" | "limit" | "sendFailed" };

function invitationEmail(params: { locale: "fr" | "en"; referrerName: string; url: string }) {
  const fr = params.locale === "fr";
  const subject = fr ? `${params.referrerName} vous invite à devenir tuteur sur FutureTutor` : `${params.referrerName} invites you to tutor on FutureTutor`;
  const body = fr
    ? [
        `${params.referrerName}, tuteur sur FutureTutor, pense que vous feriez un excellent tuteur.`,
        "FutureTutor est une plateforme canadienne de tutorat : elle vous trouve des élèves, vous fournit une classe virtuelle et vous paie automatiquement après chaque séance.",
        "Votre candidature sera examinée en priorité grâce à cette invitation.",
        "Vous recevez ce message une seule fois, à la demande de la personne qui vous invite. Si cela ne vous intéresse pas, ignorez-le simplement.",
      ]
    : [
        `${params.referrerName}, a tutor on FutureTutor, thinks you would make a great tutor.`,
        "FutureTutor is a Canadian tutoring platform: it finds you students, gives you a virtual classroom and pays you automatically after every session.",
        "Thanks to this invitation, your application will be reviewed first.",
        "You receive this message once, at the request of the person who invited you. If you're not interested, simply ignore it.",
      ];
  const footer = fr ? "FutureTutor · support@futuretutor.ca" : "FutureTutor · support@futuretutor.ca";
  const html = renderEmailShell({ locale: params.locale, title: subject, heading: subject, bodyRows: body, rows: [], buttonLabel: fr ? "Découvrir et postuler" : "Learn more and apply", buttonUrl: params.url, footer });
  return { subject, html, text: [subject, "", ...body, "", params.url, "", footer].join("\n") };
}

/** An approved tutor invites one colleague by email (one invitation per email, ever). */
export async function inviteColleague(params: { referrerUserId: string; rawEmail: string; locale: "fr" | "en"; baseUrl: string }): Promise<InviteResult> {
  const email = params.rawEmail.trim().toLowerCase();
  if (!EMAIL_PATTERN.test(email) || email.length > 254) return { ok: false, error: "invalidEmail" };
  const referrer = await db.tutorProfile.findUnique({
    where: { userId: params.referrerUserId },
    select: { id: true, applicationStatus: true, user: { select: { email: true, name: true, deactivatedAt: true } } },
  });
  if (!referrer || referrer.applicationStatus !== "APPROVED" || referrer.user.deactivatedAt) return { ok: false, error: "notApproved" };
  if (referrer.user.email.toLowerCase() === email) return { ok: false, error: "self" };
  if (await db.user.findUnique({ where: { email }, select: { id: true } })) return { ok: false, error: "alreadyUser" };
  if (await db.tutorReferral.findUnique({ where: { inviteeEmail: email }, select: { id: true } })) return { ok: false, error: "alreadyInvited" };
  const recent = await db.tutorReferral.count({ where: { referrerTutorProfileId: referrer.id, invitedAt: { gte: new Date(Date.now() - 30 * 24 * 3600_000) } } });
  if (recent >= MAX_INVITES_PER_30_DAYS) return { ok: false, error: "limit" };

  const token = randomBytes(18).toString("base64url");
  let referralId: string;
  try {
    const created = await db.tutorReferral.create({ data: { referrerTutorProfileId: referrer.id, inviteeEmail: email, token, rewardCents: TUTOR_REFERRAL_BONUS_CENTS } });
    referralId = created.id;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") return { ok: false, error: "alreadyInvited" };
    throw error;
  }
  try {
    const url = `${params.baseUrl}/${params.locale}/become-a-tutor?ref=${encodeURIComponent(token)}`;
    const content = invitationEmail({ locale: params.locale, referrerName: referrer.user.name?.trim() || (params.locale === "fr" ? "Un tuteur" : "A tutor"), url });
    await resolveSendAdminAlertEmail()({ to: email, ...content });
  } catch {
    // The invitation could not leave: remove it so the tutor can try again.
    await db.tutorReferral.delete({ where: { id: referralId } }).catch(() => undefined);
    return { ok: false, error: "sendFailed" };
  }
  await writeAuditLog({ actorUserId: params.referrerUserId, action: "tutor_referral.invited", entityType: "TutorReferral", entityId: referralId });
  return { ok: true };
}

export async function listReferralsOfTutor(referrerUserId: string) {
  const referrer = await db.tutorProfile.findUnique({ where: { userId: referrerUserId }, select: { id: true } });
  if (!referrer) return [];
  return db.tutorReferral.findMany({
    where: { referrerTutorProfileId: referrer.id },
    select: { id: true, inviteeEmail: true, status: true, invitedAt: true, rewardCents: true, rewardedAt: true },
    orderBy: { invitedAt: "desc" },
    take: 50,
  });
}

/**
 * Called right after a tutor account is created. Attaches the invitation by
 * its link token, or by the invited email. Never throws: a referral must
 * never block a signup.
 */
export async function attachReferralOnSignup(params: { userId: string; email: string; token?: string | null }): Promise<void> {
  try {
    const email = params.email.trim().toLowerCase();
    const referral =
      (params.token ? await db.tutorReferral.findUnique({ where: { token: params.token } }) : null) ??
      (await db.tutorReferral.findUnique({ where: { inviteeEmail: email } }));
    if (!referral || referral.status !== "INVITED") return;
    const profile = await db.tutorProfile.findUnique({ where: { userId: params.userId }, select: { id: true } });
    if (!profile || profile.id === referral.referrerTutorProfileId) return;
    await db.tutorReferral.updateMany({
      where: { id: referral.id, status: "INVITED" },
      data: { status: "SIGNED_UP", inviteeUserId: params.userId, inviteeTutorProfileId: profile.id, signedUpAt: new Date() },
    });
  } catch (error) {
    console.error("[referrals] attach on signup failed", error instanceof Error ? error.message : String(error));
  }
}

/** tutorProfileId → referrer's name, for the applications board ("Referred" badge, reviewed first). */
export async function referredTutorProfileIds(): Promise<Map<string, string>> {
  const rows = await db.tutorReferral.findMany({
    where: { inviteeTutorProfileId: { not: null }, status: { in: ["SIGNED_UP", "APPROVED", "QUALIFIED", "REWARDED"] } },
    select: { inviteeTutorProfileId: true, referrerTutorProfileId: true },
  });
  if (!rows.length) return new Map();
  const referrers = await db.tutorProfile.findMany({ where: { id: { in: rows.map((r) => r.referrerTutorProfileId) } }, select: { id: true, user: { select: { name: true } } } });
  const names = new Map(referrers.map((r) => [r.id, r.user.name ?? ""]));
  return new Map(rows.map((r) => [r.inviteeTutorProfileId as string, names.get(r.referrerTutorProfileId) ?? ""]));
}

/**
 * Moves referrals forward (idempotent; run by the daily cron and when the
 * admin page opens): SIGNED_UP → APPROVED → QUALIFIED. Qualification alerts
 * the team (bonus to pay) and tells the referrer.
 */
export async function advanceReferrals(now = new Date()): Promise<{ approved: number; qualified: number }> {
  let approved = 0;
  let qualified = 0;
  const signedUp = await db.tutorReferral.findMany({ where: { status: "SIGNED_UP", inviteeTutorProfileId: { not: null } }, select: { id: true, inviteeTutorProfileId: true } });
  for (const referral of signedUp) {
    const profile = await db.tutorProfile.findUnique({ where: { id: referral.inviteeTutorProfileId as string }, select: { applicationStatus: true } });
    if (profile?.applicationStatus !== "APPROVED") continue;
    const updated = await db.tutorReferral.updateMany({ where: { id: referral.id, status: "SIGNED_UP" }, data: { status: "APPROVED", approvedAt: now } });
    approved += updated.count;
  }

  const waiting = await db.tutorReferral.findMany({ where: { status: "APPROVED", inviteeTutorProfileId: { not: null } } });
  for (const referral of waiting) {
    const completed = await db.booking.count({ where: { tutorProfileId: referral.inviteeTutorProfileId as string, status: "COMPLETED" } });
    if (completed < TUTOR_REFERRAL_QUALIFYING_SESSIONS) continue;
    const [referrer, invitee] = await Promise.all([
      db.tutorProfile.findUnique({ where: { id: referral.referrerTutorProfileId }, select: { userId: true, user: { select: { name: true } } } }),
      db.tutorProfile.findUnique({ where: { id: referral.inviteeTutorProfileId as string }, select: { user: { select: { name: true } } } }),
    ]);
    const done = await db.$transaction(async (tx) => {
      const updated = await tx.tutorReferral.updateMany({ where: { id: referral.id, status: "APPROVED" }, data: { status: "QUALIFIED", qualifiedAt: now } });
      if (!updated.count) return false;
      const referrerName = referrer?.user.name ?? "";
      const inviteeName = invitee?.user.name ?? referral.inviteeEmail;
      await emitAdminAlert(tx, {
        event: "REFERRAL_BONUS_DUE",
        dedupeKey: `referralBonus:${referral.id}`,
        tutorProfileId: null,
        recipientPermission: "ADMIN_PAYMENTS_READ",
        adminPath: "/admin/referrals",
        detail: { referrerName, inviteeName, amountCents: referral.rewardCents },
        inAppTitle: "Referral bonus to pay",
        inAppBody: `${referrerName} referred ${inviteeName}, who has completed ${TUTOR_REFERRAL_QUALIFYING_SESSIONS} sessions. Pay the referral bonus.`,
      });
      if (referrer) {
        await notifyUser(tx, {
          userId: referrer.userId,
          type: "tutor_referral.qualified",
          title: "Referral bonus earned",
          body: `${inviteeName} has completed ${TUTOR_REFERRAL_QUALIFYING_SESSIONS} sessions. Your referral bonus will be paid to you soon.`,
          metadata: { tutorReferralId: referral.id },
          dedupeKey: `tutor_referral:${referral.id}:qualified`,
        });
      }
      await writeAuditLog({ action: "tutor_referral.qualified", entityType: "TutorReferral", entityId: referral.id }, tx);
      return true;
    });
    if (done) qualified += 1;
  }
  if (qualified) await dispatchAdminAlertsAfterCommit();
  return { approved, qualified };
}

export async function listReferralsForAdmin() {
  const referrals = await db.tutorReferral.findMany({ orderBy: [{ qualifiedAt: { sort: "desc", nulls: "last" } }, { invitedAt: "desc" }], take: 300 });
  const ids = [...new Set(referrals.flatMap((r) => [r.referrerTutorProfileId, r.inviteeTutorProfileId].filter((v): v is string => Boolean(v))))];
  const profiles = await db.tutorProfile.findMany({ where: { id: { in: ids } }, select: { id: true, stripeConnectStatus: true, user: { select: { name: true, email: true } } } });
  const byId = new Map(profiles.map((p) => [p.id, p]));
  return referrals.map((r) => ({
    ...r,
    referrer: byId.get(r.referrerTutorProfileId) ?? null,
    invitee: r.inviteeTutorProfileId ? byId.get(r.inviteeTutorProfileId) ?? null : null,
  }));
}

export type PayBonusResult = { ok: true } | { ok: false; error: "notFound" | "notQualified" | "inProgress" | "connectNotReady" | "transferFailed"; reason?: string };

/**
 * The administrator's "Pay" click. Claims the referral atomically (so two
 * clicks or two admins can never pay twice), checks the referrer can be
 * paid, then asks tutorTransfers.ts for the Stripe transfer.
 */
export async function payReferralBonus(adminUserId: string, referralId: string): Promise<PayBonusResult> {
  const referral = await db.tutorReferral.findUnique({ where: { id: referralId } });
  if (!referral) return { ok: false, error: "notFound" };
  if (referral.status !== "QUALIFIED") return { ok: false, error: "notQualified" };
  const claimed = await db.tutorReferral.updateMany({ where: { id: referralId, status: "QUALIFIED", rewardPayoutState: null }, data: { rewardPayoutState: "PENDING", rewardFailureReason: null } });
  if (!claimed.count) return { ok: false, error: "inProgress" };

  const release = (reason: string | null) => db.tutorReferral.update({ where: { id: referralId }, data: { rewardPayoutState: null, rewardFailureReason: reason } });
  const referrer = await db.tutorProfile.findUnique({ where: { id: referral.referrerTutorProfileId }, select: { userId: true, stripeConnectStatus: true, stripeConnectAccountId: true } });
  if (!referrer || referrer.stripeConnectStatus !== "ACTIVE" || !referrer.stripeConnectAccountId) {
    await release("Connect account not ready");
    return { ok: false, error: "connectNotReady" };
  }

  const transfer = await createReferralBonusTransfer({ referralId, amountCents: referral.rewardCents, currency: referral.currency, destinationAccountId: referrer.stripeConnectAccountId });
  if (!transfer.ok) {
    await release(transfer.reason);
    await writeAuditLog({ actorUserId: adminUserId, action: "tutor_referral.bonus_failed", entityType: "TutorReferral", entityId: referralId, metadata: { reason: transfer.reason } });
    return { ok: false, error: "transferFailed", reason: transfer.reason };
  }

  const amount = (referral.rewardCents / 100).toFixed(2);
  await db.$transaction(async (tx) => {
    await tx.tutorReferral.update({
      where: { id: referralId },
      data: { status: "REWARDED", rewardPayoutState: "PAID", rewardStripeTransferId: transfer.transferId, rewardPaidByUserId: adminUserId, rewardedAt: new Date() },
    });
    await notifyUser(tx, {
      userId: referrer.userId,
      type: "tutor_referral.bonus_paid",
      title: "Referral bonus sent",
      body: `${amount} ${referral.currency} has been sent to your account.`,
      metadata: { tutorReferralId: referralId },
      dedupeKey: `tutor_referral:${referralId}:paid`,
    });
    await writeAuditLog({ actorUserId: adminUserId, action: "tutor_referral.bonus_paid", entityType: "TutorReferral", entityId: referralId, metadata: { amountCents: referral.rewardCents, transferId: transfer.transferId } }, tx);
  });
  return { ok: true };
}
