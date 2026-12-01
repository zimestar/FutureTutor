import { z } from "zod";

/**
 * CAMPAIGNS1 — who a campaign goes to. Criteria combine with AND; inside a
 * criterion, values combine with OR. An empty list means "no filter".
 */
export const AUDIENCE_ROLES = ["TUTOR", "STUDENT", "PARENT"] as const;
export const TUTOR_STAGES = ["DRAFT", "TRAINING", "INTERVIEW", "FINAL_REVIEW", "APPROVED"] as const;
export type TutorStage = (typeof TUTOR_STAGES)[number];

/** Application statuses behind each journey stage shown to the admin. */
export const TUTOR_STAGE_STATUSES: Record<TutorStage, string[]> = {
  DRAFT: ["DRAFT"],
  TRAINING: ["SUBMITTED", "UNDER_REVIEW", "TRAINING_REQUIRED", "TRAINING_COMPLETED", "EXAM_REQUIRED", "EXAM_COMPLETED"],
  INTERVIEW: ["INTERVIEW_REQUIRED", "INTERVIEW_COMPLETED"],
  FINAL_REVIEW: ["FINAL_REVIEW"],
  APPROVED: ["APPROVED"],
};

export const CAMPAIGN_CATEGORIES = ["newsletter", "tutors", "families", "announcement", "reminder"] as const;
export type CampaignCategory = (typeof CAMPAIGN_CATEGORIES)[number];

export const audienceSchema = z.object({
  roles: z.array(z.enum(AUDIENCE_ROLES)).max(3).default([]),
  tutorStages: z.array(z.enum(TUTOR_STAGES)).max(5).default([]),
  locales: z.array(z.enum(["fr", "en"])).max(2).default([]),
  provinces: z.array(z.string().regex(/^[A-Z]{2}$/)).max(13).default([]),
  signedUpAfter: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  signedUpBefore: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
  verifiedOnly: z.boolean().default(false),
});
export type AudienceCriteria = z.infer<typeof audienceSchema>;

export function emptyAudience(): AudienceCriteria {
  return { roles: [], tutorStages: [], locales: [], provinces: [], signedUpAfter: null, signedUpBefore: null, verifiedOnly: false };
}

export const PROVINCES = ["AB", "BC", "MB", "NB", "NL", "NS", "NT", "NU", "ON", "PE", "QC", "SK", "YT"] as const;
