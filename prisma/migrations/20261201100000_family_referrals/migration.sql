-- FAMILY-REFERRAL1 — families invite families; rewards are personal promo codes.

-- AlterTable
ALTER TABLE "Promotion" ADD COLUMN "restrictedToUserId" TEXT;

-- CreateIndex
CREATE INDEX "Promotion_restrictedToUserId_idx" ON "Promotion"("restrictedToUserId");

-- CreateEnum
CREATE TYPE "FamilyReferralStatus" AS ENUM ('SIGNED_UP', 'QUALIFIED', 'CANCELLED');

-- CreateTable
CREATE TABLE "FamilyReferralLink" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FamilyReferralLink_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FamilyReferral" (
    "id" TEXT NOT NULL,
    "referrerUserId" TEXT NOT NULL,
    "refereeUserId" TEXT NOT NULL,
    "status" "FamilyReferralStatus" NOT NULL DEFAULT 'SIGNED_UP',
    "welcomePromotionId" TEXT,
    "rewardPromotionId" TEXT,
    "signedUpAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "qualifiedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FamilyReferral_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FamilyReferralLink_userId_key" ON "FamilyReferralLink"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "FamilyReferralLink_code_key" ON "FamilyReferralLink"("code");

-- CreateIndex
CREATE UNIQUE INDEX "FamilyReferral_refereeUserId_key" ON "FamilyReferral"("refereeUserId");

-- CreateIndex
CREATE UNIQUE INDEX "FamilyReferral_welcomePromotionId_key" ON "FamilyReferral"("welcomePromotionId");

-- CreateIndex
CREATE UNIQUE INDEX "FamilyReferral_rewardPromotionId_key" ON "FamilyReferral"("rewardPromotionId");

-- CreateIndex
CREATE INDEX "FamilyReferral_referrerUserId_status_idx" ON "FamilyReferral"("referrerUserId", "status");

-- CreateIndex
CREATE INDEX "FamilyReferral_status_idx" ON "FamilyReferral"("status");
