-- MATCHING-LEADS1 — families who could not find a tutor, followed up by the team.

-- CreateEnum
CREATE TYPE "MatchingLeadSource" AS ENUM ('QUICK_MATCH_NO_TUTOR', 'DIRECTORY_REQUEST');

-- CreateEnum
CREATE TYPE "MatchingLeadStatus" AS ENUM ('NEW', 'CONTACTED', 'ASSIGNED', 'CLOSED');

-- AlterEnum
ALTER TYPE "AdminAlertEvent" ADD VALUE 'MATCHING_LEAD_CREATED';

-- CreateTable
CREATE TABLE "MatchingLead" (
    "id" TEXT NOT NULL,
    "source" "MatchingLeadSource" NOT NULL,
    "status" "MatchingLeadStatus" NOT NULL DEFAULT 'NEW',
    "userId" TEXT,
    "tutoringRequestId" TEXT,
    "requesterRole" TEXT,
    "contactName" TEXT NOT NULL,
    "contactEmail" TEXT NOT NULL,
    "contactPhone" TEXT,
    "studentName" TEXT,
    "subjectSlug" TEXT,
    "subjectText" TEXT,
    "levelSlug" TEXT,
    "tutoringMode" "TutoringMode",
    "city" TEXT,
    "province" TEXT,
    "requestedStartAt" TIMESTAMP(3),
    "availability" TEXT,
    "message" TEXT,
    "locale" TEXT NOT NULL DEFAULT 'fr',
    "adminNote" TEXT,
    "assignedTutorName" TEXT,
    "handledByUserId" TEXT,
    "contactedAt" TIMESTAMP(3),
    "closedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MatchingLead_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MatchingLead_tutoringRequestId_key" ON "MatchingLead"("tutoringRequestId");

-- CreateIndex
CREATE INDEX "MatchingLead_status_createdAt_idx" ON "MatchingLead"("status", "createdAt");

-- CreateIndex
CREATE INDEX "MatchingLead_contactEmail_idx" ON "MatchingLead"("contactEmail");
