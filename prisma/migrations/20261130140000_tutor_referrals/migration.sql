-- REFERRAL1 — tutors invite colleagues; bonus paid by an administrator once qualified.

-- CreateEnum
CREATE TYPE "TutorReferralStatus" AS ENUM ('INVITED', 'SIGNED_UP', 'APPROVED', 'QUALIFIED', 'REWARDED', 'CANCELLED');

-- CreateTable
CREATE TABLE "TutorReferral" (
    "id" TEXT NOT NULL,
    "referrerTutorProfileId" TEXT NOT NULL,
    "inviteeEmail" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "status" "TutorReferralStatus" NOT NULL DEFAULT 'INVITED',
    "inviteeUserId" TEXT,
    "inviteeTutorProfileId" TEXT,
    "rewardCents" INTEGER NOT NULL DEFAULT 2500,
    "currency" TEXT NOT NULL DEFAULT 'CAD',
    "rewardPayoutState" TEXT,
    "rewardStripeTransferId" TEXT,
    "rewardPaidByUserId" TEXT,
    "rewardFailureReason" TEXT,
    "invitedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "signedUpAt" TIMESTAMP(3),
    "approvedAt" TIMESTAMP(3),
    "qualifiedAt" TIMESTAMP(3),
    "rewardedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TutorReferral_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TutorReferral_inviteeEmail_key" ON "TutorReferral"("inviteeEmail");

-- CreateIndex
CREATE UNIQUE INDEX "TutorReferral_token_key" ON "TutorReferral"("token");

-- CreateIndex
CREATE UNIQUE INDEX "TutorReferral_inviteeUserId_key" ON "TutorReferral"("inviteeUserId");

-- CreateIndex
CREATE UNIQUE INDEX "TutorReferral_rewardStripeTransferId_key" ON "TutorReferral"("rewardStripeTransferId");

-- CreateIndex
CREATE INDEX "TutorReferral_referrerTutorProfileId_status_idx" ON "TutorReferral"("referrerTutorProfileId", "status");

-- CreateIndex
CREATE INDEX "TutorReferral_status_idx" ON "TutorReferral"("status");
