-- SESSION-REPORT1 — post-session reports for parents.
-- CreateEnum
CREATE TYPE "SessionReportUnderstanding" AS ENUM ('MASTERED', 'PROGRESSING', 'NEEDS_REVIEW');

-- CreateTable
CREATE TABLE "SessionReport" (
    "id" TEXT NOT NULL,
    "bookingId" TEXT NOT NULL,
    "tutorProfileId" TEXT NOT NULL,
    "studentProfileId" TEXT NOT NULL,
    "topics" TEXT NOT NULL,
    "engagement" INTEGER NOT NULL,
    "understanding" "SessionReportUnderstanding" NOT NULL,
    "homework" TEXT,
    "summary" TEXT NOT NULL,
    "nextSteps" TEXT,
    "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "guardiansNotifiedAt" TIMESTAMP(3),

    CONSTRAINT "SessionReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SessionReportReminder" (
    "bookingId" TEXT NOT NULL,
    "sentAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SessionReportReminder_pkey" PRIMARY KEY ("bookingId")
);

-- CreateIndex
CREATE UNIQUE INDEX "SessionReport_bookingId_key" ON "SessionReport"("bookingId");

-- CreateIndex
CREATE INDEX "SessionReport_tutorProfileId_submittedAt_idx" ON "SessionReport"("tutorProfileId", "submittedAt");

-- CreateIndex
CREATE INDEX "SessionReport_studentProfileId_submittedAt_idx" ON "SessionReport"("studentProfileId", "submittedAt");

