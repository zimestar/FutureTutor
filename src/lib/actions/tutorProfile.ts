"use server";

import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { tutorAboutSchema, tutorProfileSchema, tutorTeachingSchema, type TutorProfileInput, type TutorProfilePart } from "@/schemas/tutorProfile";
import { parseStrictCalendarDate } from "@/schemas/auth";
import { isOfAgeOfMajority } from "@/lib/studentAgePolicy";
import { redirect } from "@/i18n/navigation";
import { submitApplication, MissingEducationDocumentError, MissingWorkAuthorizationError, TransitionGateError, TutorAgeRequirementError } from "@/services/tutorApplicationWorkflow";
import { TUTOR_AGREEMENT_VERSION } from "@/content/legal/tutorAgreementContent.en";

export type TutorProfileActionState =
  | {
      error?: string;
      success?: boolean;
      /** ONBOARD1 — which fields failed, so the form can point at them. */
      fieldErrors?: Partial<Record<keyof TutorProfileInput, string>>;
      /** ONBOARD1 — what the person typed, so a rejected save never wipes the form. */
      values?: Record<string, string | string[]>;
      attempt?: number;
    }
  | undefined;

async function requireTutorProfile() {
  const session = await auth();
  if (!session?.user || session.user.role !== "TUTOR") {
    return null;
  }
  return db.tutorProfile.findUnique({ where: { userId: session.user.id } });
}

async function applyAboutFields(tutorProfileId: string, data: Pick<TutorProfileInput, "headline" | "bio" | "yearsExperience" | "city" | "province" | "dateOfBirth">) {
  await db.tutorProfile.update({
    where: { id: tutorProfileId },
    data: {
      headline: data.headline,
      bio: data.bio,
      yearsExperience: data.yearsExperience,
      city: data.city,
      province: data.province,
      dateOfBirth: new Date(`${data.dateOfBirth}T00:00:00.000Z`),
    },
  });
}

async function applyTeachingFields(tutorProfileId: string, data: Pick<TutorProfileInput, "subjectSlugs" | "levelSlugs" | "languages" | "learningMode">) {
  const [subjectRows, levelRows] = await Promise.all([
    db.subject.findMany({ where: { slug: { in: data.subjectSlugs } }, select: { id: true } }),
    db.academicLevel.findMany({ where: { slug: { in: data.levelSlugs } }, select: { id: true } }),
  ]);

  await db.$transaction([
    db.tutorProfile.update({ where: { id: tutorProfileId }, data: { learningMode: data.learningMode } }),
    db.tutorSubject.deleteMany({ where: { tutorProfileId } }),
    db.tutorSubject.createMany({
      data: subjectRows.map((s) => ({ tutorProfileId, subjectId: s.id })),
    }),
    db.tutorLevel.deleteMany({ where: { tutorProfileId } }),
    db.tutorLevel.createMany({
      data: levelRows.map((l) => ({ tutorProfileId, academicLevelId: l.id })),
    }),
    db.tutorLanguage.deleteMany({ where: { tutorProfileId } }),
    db.tutorLanguage.createMany({
      data: data.languages.map((language) => ({ tutorProfileId, language })),
    }),
  ]);
}

/** Saves the profile fields. Submitting the application is a separate step
 * (submitTutorApplicationAction), offered at the end of the profile page once
 * the profile is complete and a transcript, diploma or degree is uploaded. */
export async function updateTutorProfileAction(
  _prevState: TutorProfileActionState,
  formData: FormData
): Promise<TutorProfileActionState> {
  const t = await getTranslations("tutorProfileForm.errors");
  const tField = await getTranslations("tutorProfileForm.fieldErrors");
  const tutorProfile = await requireTutorProfile();
  if (!tutorProfile) return { error: t("notATutor") };

  const partRaw = formData.get("part");
  const part: TutorProfilePart = partRaw === "about" || partRaw === "teaching" ? partRaw : "all";
  const locale = formData.get("locale") === "fr" ? "fr" : "en";
  const raw = {
    headline: formData.get("headline"),
    bio: formData.get("bio"),
    subjectSlugs: formData.getAll("subjectSlugs"),
    levelSlugs: formData.getAll("levelSlugs"),
    languages: formData.getAll("languages"),
    yearsExperience: formData.get("yearsExperience"),
    city: formData.get("city"),
    province: formData.get("province"),
    dateOfBirth: formData.get("dateOfBirth"),
    learningMode: formData.get("learningMode"),
  };
  // ONBOARD1 — echo back what was typed: React resets a form after its action,
  // and the form re-renders with these values, so nothing typed is ever lost.
  const values: Record<string, string | string[]> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (Array.isArray(value)) values[key] = value.filter((v): v is string => typeof v === "string");
    else if (typeof value === "string") values[key] = value;
  }
  const fail = (error: string, fieldErrors?: Partial<Record<keyof TutorProfileInput, string>>): TutorProfileActionState => ({
    error,
    fieldErrors,
    values,
    attempt: Date.now(),
  });

  const schema = part === "about" ? tutorAboutSchema : part === "teaching" ? tutorTeachingSchema : tutorProfileSchema;
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof TutorProfileInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof TutorProfileInput;
      if (field && !fieldErrors[field]) fieldErrors[field] = tField(field);
    }
    return fail(t("invalidInput"), fieldErrors);
  }
  const data = parsed.data as Partial<TutorProfileInput>;

  if (part !== "teaching") {
    // TUTOR-AGE1 — a real past date, and the age of majority of the province.
    const dob = parseStrictCalendarDate(data.dateOfBirth!);
    if (!dob || dob.getTime() > Date.now()) return fail(t("dateOfBirthInvalid"), { dateOfBirth: t("dateOfBirthInvalid") });
    if (!isOfAgeOfMajority(dob, data.province!)) return fail(t("underage"), { dateOfBirth: t("underage") });
    await applyAboutFields(tutorProfile.id, data as TutorProfileInput);
  }
  if (part !== "about") await applyTeachingFields(tutorProfile.id, data as TutorProfileInput);

  revalidatePath("/[locale]/tutor/profile", "page");
  // ONBOARD1 — while applying, each step leads to the next one.
  if (tutorProfile.applicationStatus === "DRAFT" && part !== "all") {
    redirect({ href: `/tutor/profile?step=${part === "about" ? "teaching" : "submit"}`, locale });
  }
  return { success: true };
}

/** TUTOR-AUTO1 — final step of the profile page: accepts the Tutor Agreement
 * and submits the saved profile, which opens the training right away. */
export async function submitTutorApplicationAction(
  _prevState: TutorProfileActionState,
  formData: FormData
): Promise<TutorProfileActionState> {
  const t = await getTranslations("tutorProfileForm.errors");
  const tutorProfile = await requireTutorProfile();
  if (!tutorProfile) return { error: t("notATutor") };
  if (tutorProfile.applicationStatus !== "DRAFT") return { error: t("alreadySubmitted") };

  // FG-LEGAL2 — the agreement is accepted at submission, never on a plain save.
  if (!formData.get("tutorAgreementAccepted")) {
    return { error: t("tutorAgreementRequired") };
  }

  const locale = formData.get("locale") === "fr" ? "fr" : "en";
  // Written just before submitApplication, in its own statement — the
  // service re-checks tutorAgreementAcceptedAt itself (defense in depth),
  // so this write must land first for a genuine submission to pass its gate.
  await db.tutorProfile.update({
    where: { id: tutorProfile.id },
    data: {
      tutorAgreementAcceptedAt: new Date(),
      tutorAgreementAcceptedVersion: TUTOR_AGREEMENT_VERSION,
      tutorAgreementAcceptedLocale: locale,
    },
  });
  try {
    await submitApplication(tutorProfile.id, tutorProfile.userId);
  } catch (error) {
    if (error instanceof MissingEducationDocumentError) return { error: t("educationDocumentRequired") };
    if (error instanceof MissingWorkAuthorizationError) return { error: t("workAuthorizationRequired") };
    if (error instanceof TutorAgeRequirementError) return { error: t("ageRequirement") };
    if (error instanceof TransitionGateError) return { error: t("profileIncomplete") };
    return { error: t("invalidInput") };
  }

  revalidatePath("/[locale]/tutor", "layout");
  // The application is now in training: send the candidate straight there.
  redirect({ href: "/tutor/training", locale });
  return { success: true };
}

/** FG-LEGAL2 — re-acceptance path for a Tutor who reached APPROVED before the
 * Tutor Agreement existed (or otherwise never accepted it), surfaced as a
 * dashboard banner (see TutorDashboardPage) rather than requiring them to
 * revisit the profile-submission flow they already passed. Separate from
 * updateTutorProfileAction's own acceptance write above so an already-
 * APPROVED tutor accepting here never re-triggers submitApplication. */
export async function acceptTutorAgreementAction(
  _prevState: TutorProfileActionState,
  formData: FormData
): Promise<TutorProfileActionState> {
  const t = await getTranslations("tutorProfileForm.errors");
  const tutorProfile = await requireTutorProfile();
  if (!tutorProfile) return { error: t("notATutor") };

  if (!formData.get("tutorAgreementAccepted")) {
    return { error: t("tutorAgreementRequired") };
  }

  const locale = typeof formData.get("locale") === "string" ? (formData.get("locale") as string) : "en";
  await db.tutorProfile.update({
    where: { id: tutorProfile.id },
    data: {
      tutorAgreementAcceptedAt: new Date(),
      tutorAgreementAcceptedVersion: TUTOR_AGREEMENT_VERSION,
      tutorAgreementAcceptedLocale: locale,
    },
  });

  revalidatePath("/tutor/dashboard");
  return { success: true };
}
