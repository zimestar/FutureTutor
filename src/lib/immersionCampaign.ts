/**
 * IMMERSION1 — French immersion + January exams landing page (/immersion).
 * Shared by the page, its form and the server action.
 */
export const IMMERSION_CAMPAIGN = "immersion-janvier";
export const IMMERSION_NEEDS = ["homework", "exams", "both"] as const;
export const IMMERSION_SUBJECTS = ["french", "math", "science", "social", "several"] as const;
export const IMMERSION_GRADES = [
  { value: "k3", level: "elementary", fr: "Maternelle à 3e année", en: "K to Grade 3" },
  { value: "g46", level: "elementary", fr: "4e à 6e année", en: "Grades 4 to 6" },
  { value: "g79", level: "middleSchool", fr: "7e à 9e année", en: "Grades 7 to 9" },
  { value: "g1012", level: "highSchool", fr: "10e à 12e année", en: "Grades 10 to 12" },
] as const;

/** UTM values are short slugs (facebook, kijiji, google…); anything else is dropped. */
export function cleanUtm(value: string | null | undefined): string | undefined {
  const v = (value ?? "").trim().toLowerCase();
  return /^[a-z0-9][a-z0-9._-]{0,39}$/.test(v) ? v : undefined;
}
