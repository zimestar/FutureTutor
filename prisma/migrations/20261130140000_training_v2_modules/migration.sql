-- TUTOR-TRAINING2 — the interactive training replaces the text-only
-- acknowledgement modules. Content lives in src/content/training; these rows
-- only anchor progress (TutorTrainingProgress) and the completion gate.
UPDATE "TrainingModule" SET "isActive" = false, "isRequired" = false, "updatedAt" = CURRENT_TIMESTAMP
WHERE "slug" NOT LIKE 'training-v2-%';

INSERT INTO "TrainingModule" ("id", "slug", "title", "description", "durationMinutes", "sortOrder", "isRequired", "isActive", "createdAt", "updatedAt")
VALUES
  (gen_random_uuid()::text, 'training-v2-welcome',  'Welcome to FutureTutor',                  'Mission, commitments, status and journey.', 15, 0, true, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (gen_random_uuid()::text, 'training-v2-platform', 'Using the platform',                      'Profile, availability, bookings, Quick Match, classroom, messaging, payouts.', 25, 1, true, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (gen_random_uuid()::text, 'training-v2-safety',   'Child safety and professional conduct',   'Boundaries, minors, gifts, reporting, privacy.', 25, 2, true, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (gen_random_uuid()::text, 'training-v2-pedagogy', 'Teaching well',                           'Diagnose, one goal, explain, question, feedback, motivation.', 25, 3, true, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (gen_random_uuid()::text, 'training-v2-online',   'Great online sessions',                   'Equipment, setting, screen sharing, attendance.', 20, 4, true, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (gen_random_uuid()::text, 'training-v2-families', 'Families and academic integrity',         'Parents, disagreements, integrity, the platform.', 20, 5, true, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
  (gen_random_uuid()::text, 'training-v2-policies', 'Policies to know',                        'Punctuality, no-shows, cancellations, quality, taxes.', 20, 6, true, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("slug") DO UPDATE SET "isActive" = true, "isRequired" = true, "sortOrder" = EXCLUDED."sortOrder", "updatedAt" = CURRENT_TIMESTAMP;
