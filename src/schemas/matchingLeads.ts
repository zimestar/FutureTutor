import { z } from "zod";

/** MATCHING-LEADS1 — input rules for the public "I can't find a tutor" form. */
export const MATCHING_LEAD_STATUSES = ["NEW", "CONTACTED", "ASSIGNED", "CLOSED"] as const;
export const MATCHING_LEAD_REQUESTER_ROLES = ["PARENT", "STUDENT"] as const;
export const MATCHING_LEAD_MODES = ["ONLINE", "IN_PERSON", "BOTH"] as const;
export const MATCHING_LEAD_LEVELS = ["elementary", "middleSchool", "highSchool", "cegepCollege", "university", "adultLearner"] as const;

export const MATCHING_LEAD_TEXT_MAX = 120;
export const MATCHING_LEAD_LONG_TEXT_MAX = 2000;
export const MATCHING_LEAD_NOTE_MAX = 4000;

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, "too_long")
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined));

export const createMatchingLeadSchema = z.object({
  requesterRole: z.enum(MATCHING_LEAD_REQUESTER_ROLES),
  contactName: z.string().trim().min(2, "too_short").max(MATCHING_LEAD_TEXT_MAX, "too_long"),
  contactEmail: z.string().trim().toLowerCase().email("invalid_email").max(254, "too_long"),
  // Digits, spaces, +, -, ( ) and . only — never free text in a phone field.
  contactPhone: optionalText(30).refine((value) => value === undefined || /^[+()\d\s.-]{7,30}$/.test(value), "invalid_phone"),
  studentName: optionalText(MATCHING_LEAD_TEXT_MAX),
  subjectSlug: optionalText(60),
  subjectText: optionalText(MATCHING_LEAD_TEXT_MAX),
  levelSlug: z.enum(MATCHING_LEAD_LEVELS).optional(),
  tutoringMode: z.enum(MATCHING_LEAD_MODES),
  city: optionalText(MATCHING_LEAD_TEXT_MAX),
  availability: optionalText(MATCHING_LEAD_LONG_TEXT_MAX),
  message: optionalText(MATCHING_LEAD_LONG_TEXT_MAX),
  consent: z.literal(true),
}).refine((value) => Boolean(value.subjectSlug || value.subjectText), { message: "subject_required", path: ["subjectSlug"] })
  .refine((value) => value.tutoringMode === "ONLINE" || Boolean(value.city), { message: "city_required", path: ["city"] });

export type CreateMatchingLeadInput = z.input<typeof createMatchingLeadSchema>;

export const updateMatchingLeadSchema = z.object({
  status: z.enum(MATCHING_LEAD_STATUSES),
  adminNote: optionalText(MATCHING_LEAD_NOTE_MAX),
  assignedTutorName: optionalText(MATCHING_LEAD_TEXT_MAX),
});
