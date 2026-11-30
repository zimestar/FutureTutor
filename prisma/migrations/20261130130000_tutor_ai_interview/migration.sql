-- TUTOR-AUTO1 — self-paced online (AI) interview: recorded spoken answers,
-- transcripts and AI pre-scoring. Additive only.

ALTER TYPE "AdminAlertEvent" ADD VALUE 'TUTOR_INTERVIEW_SUBMITTED';

CREATE TYPE "TutorInterviewMode" AS ENUM ('HUMAN', 'AI');

ALTER TABLE "TutorInterview"
  ADD COLUMN "mode" "TutorInterviewMode" NOT NULL DEFAULT 'HUMAN',
  ADD COLUMN "locale" TEXT,
  ADD COLUMN "aiRecommendation" TEXT,
  ADD COLUMN "aiSummary" TEXT,
  ADD COLUMN "aiScoredAt" TIMESTAMP(3),
  ADD COLUMN "aiModel" TEXT,
  ADD COLUMN "aiError" TEXT;

CREATE TABLE "TutorInterviewAnswer" (
  "id" TEXT NOT NULL,
  "tutorInterviewId" TEXT NOT NULL,
  "questionKey" TEXT NOT NULL,
  "position" INTEGER NOT NULL,
  "audioStorageKey" TEXT NOT NULL,
  "mimeType" TEXT NOT NULL,
  "sizeBytes" INTEGER NOT NULL,
  "durationSeconds" INTEGER NOT NULL,
  "recordedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "transcript" TEXT,
  "transcribedAt" TIMESTAMP(3),
  "aiScore" INTEGER,
  "aiNotes" TEXT,
  CONSTRAINT "TutorInterviewAnswer_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "TutorInterviewAnswer_audioStorageKey_key" ON "TutorInterviewAnswer"("audioStorageKey");
CREATE UNIQUE INDEX "TutorInterviewAnswer_tutorInterviewId_questionKey_key" ON "TutorInterviewAnswer"("tutorInterviewId", "questionKey");

ALTER TABLE "TutorInterviewAnswer"
  ADD CONSTRAINT "TutorInterviewAnswer_tutorInterviewId_fkey"
  FOREIGN KEY ("tutorInterviewId") REFERENCES "TutorInterview"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Private Supabase Storage bucket for the recordings (Supabase databases only;
-- a plain local Postgres has no storage schema and skips this).
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'storage' AND table_name = 'buckets') THEN
    INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    VALUES ('tutor-interview-recordings', 'tutor-interview-recordings', false, 15728640,
            ARRAY['audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/wav'])
    ON CONFLICT (id) DO NOTHING;
  END IF;
END $$;
