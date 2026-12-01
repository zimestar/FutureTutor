-- WORKAUTH1 — tutors declare their right to work in Canada and upload proof.
-- CreateEnum
CREATE TYPE "WorkAuthorizationStatus" AS ENUM ('CITIZEN', 'PERMANENT_RESIDENT', 'STUDY_PERMIT', 'WORK_PERMIT', 'NOT_AUTHORIZED');

-- AlterEnum
ALTER TYPE "TutorDocumentType" ADD VALUE 'WORK_AUTHORIZATION';

-- AlterTable
ALTER TABLE "TutorProfile" ADD COLUMN     "workAuthorizationDeclaredAt" TIMESTAMP(3),
ADD COLUMN     "workAuthorizationStatus" "WorkAuthorizationStatus";

