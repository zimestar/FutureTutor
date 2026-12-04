-- SIGNUP-SOURCE1 — first-touch acquisition source recorded at signup.
ALTER TABLE "User" ADD COLUMN "signupUtmSource" TEXT,
ADD COLUMN "signupUtmMedium" TEXT,
ADD COLUMN "signupUtmCampaign" TEXT,
ADD COLUMN "signupUtmContent" TEXT,
ADD COLUMN "signupLandingPath" TEXT;
