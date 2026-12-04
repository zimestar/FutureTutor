"use client";

import { useActionState, useState } from "react";
import { ProvinceSelect } from "@/components/dashboard/ProvinceSelect";
import { useLocale, useTranslations } from "next-intl";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { subjects } from "@/content/subjects";
import { updateTutorProfileAction } from "@/lib/actions/tutorProfile";
import type { TutorApplicationStatus } from "@/generated/prisma/enums";
import { TUTOR_PROFILE_FIELD_MINIMUMS, type TutorProfilePart } from "@/schemas/tutorProfile";

const levelSlugs = [
  "elementary",
  "middleSchool",
  "highSchool",
  "cegepCollege",
  "university",
  "adultLearner",
] as const;

const languageOptions = ["en", "fr"] as const;

export interface TutorProfileFormValues {
  headline: string;
  bio: string;
  subjectSlugs: string[];
  levelSlugs: string[];
  languages: string[];
  yearsExperience: number | "";
  city: string;
  province: string;
  /** TUTOR-AGE1 — YYYY-MM-DD or "". */
  dateOfBirth: string;
  learningMode: "ONLINE" | "IN_PERSON" | "BOTH" | "";
}

function CheckboxGroup({
  name,
  options,
  defaultValue,
}: {
  name: string;
  options: { value: string; label: string }[];
  defaultValue: string[];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <label
          key={option.value}
          className="flex cursor-pointer items-center gap-2 rounded-md border border-neutral-300 px-3 py-2 text-sm font-semibold text-navy has-[:checked]:border-blue has-[:checked]:bg-blue/5 has-[:checked]:text-blue"
        >
          <input
            type="checkbox"
            name={name}
            value={option.value}
            defaultChecked={defaultValue.includes(option.value)}
            className="sr-only"
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}

function FieldError({ message, id }: { message?: string; id: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm font-semibold text-error">
      {message}
    </p>
  );
}

/** ONBOARD1 — a live "x / minimum" counter, so nobody is surprised by a minimum length. */
function CountedField({
  id,
  name,
  label,
  defaultValue,
  min,
  max,
  multiline,
  error,
  countLabel,
}: {
  id: string;
  name: string;
  label: string;
  defaultValue: string;
  min: number;
  max: number;
  multiline?: boolean;
  error?: string;
  countLabel: (count: number, min: number) => string;
}) {
  const [value, setValue] = useState(defaultValue);
  const count = value.trim().length;
  const ok = count >= min;
  const describedBy = `${id}-count${error ? ` ${id}-error` : ""}`;
  const className =
    "w-full rounded-md border bg-white px-4 py-3 text-[15px] text-navy outline-none transition-colors focus:border-blue " +
    (error ? "border-error" : "border-neutral-300");
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {label}
      </label>
      {multiline ? (
        <textarea id={id} name={name} value={value} onChange={(e) => setValue(e.target.value)} rows={5} maxLength={max} required aria-invalid={Boolean(error)} aria-describedby={describedBy} className={className} />
      ) : (
        <input id={id} name={name} value={value} onChange={(e) => setValue(e.target.value)} maxLength={max} required aria-invalid={Boolean(error)} aria-describedby={describedBy} className={className} />
      )}
      <p id={`${id}-count`} className={`mt-1.5 text-xs font-semibold ${ok ? "text-success" : "text-slate"}`}>
        {countLabel(count, min)}
      </p>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function TutorProfileForm({
  values,
  applicationStatus,
  part = "all",
}: {
  values: TutorProfileFormValues;
  applicationStatus: TutorApplicationStatus;
  /** ONBOARD1 — "about" and "teaching" are the two steps of a new application. */
  part?: TutorProfilePart;
}) {
  const t = useTranslations("tutorProfileForm");
  const tSubjects = useTranslations("subjects.items");
  const tLevels = useTranslations("gradeLevels");
  const tLanguages = useTranslations("languages");
  const tMode = useTranslations("tutorCard.mode");
  const tStatus = useTranslations("dashboard.tutor.applicationStatus");
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(updateTutorProfileAction, undefined);

  const isDraft = applicationStatus === "DRAFT";
  const showAbout = part !== "teaching";
  const showTeaching = part !== "about";
  // ONBOARD1 — after a rejected save, show what the person typed (never a blank form).
  const typed = state?.values;
  const str = (key: keyof TutorProfileFormValues, fallback: string | number) =>
    typed && typeof typed[key] === "string" ? (typed[key] as string) : String(fallback);
  const list = (key: keyof TutorProfileFormValues, fallback: string[]) =>
    typed && Array.isArray(typed[key]) ? (typed[key] as string[]) : fallback;
  const v = {
    headline: str("headline", values.headline),
    bio: str("bio", values.bio),
    subjectSlugs: list("subjectSlugs", values.subjectSlugs),
    levelSlugs: list("levelSlugs", values.levelSlugs),
    languages: list("languages", values.languages),
    yearsExperience: str("yearsExperience", values.yearsExperience),
    city: str("city", values.city),
    province: str("province", values.province),
    dateOfBirth: str("dateOfBirth", values.dateOfBirth),
    learningMode: str("learningMode", values.learningMode),
  };
  const fe = state?.fieldErrors ?? {};
  const countLabel = (count: number, min: number) => t("charCount", { count, min });

  return (
    // The key remounts the fields after a rejected save, with the typed values as defaults.
    <form key={state?.attempt ?? 0} action={formAction} className="flex flex-col gap-6" noValidate>
      {state?.error && (
        <p role="alert" className="rounded-md bg-error-light px-4 py-3 text-sm font-semibold text-error">
          {Object.keys(fe).length > 0 ? t("fixFields") : state.error}
        </p>
      )}
      {state?.success && (
        <p role="status" className="rounded-md bg-success-light px-4 py-3 text-sm font-semibold text-success">
          {t("saved")}
        </p>
      )}

      {showAbout && (
        <>
          {part === "all" && (
            <div>
              <h3 className="text-base font-extrabold text-text-primary">{t("identitySectionTitle")}</h3>
              <p className="mt-1 text-sm text-text-secondary">{t("identitySectionDescription")}</p>
            </div>
          )}
          <CountedField id="headline" name="headline" label={t("headlineLabel")} defaultValue={v.headline} min={TUTOR_PROFILE_FIELD_MINIMUMS.headline} max={120} error={fe.headline} countLabel={countLabel} />
          <p className="-mt-4 text-xs text-slate">{t("headlineExample")}</p>
          <CountedField id="bio" name="bio" label={t("bioLabel")} defaultValue={v.bio} min={TUTOR_PROFILE_FIELD_MINIMUMS.bio} max={2000} multiline error={fe.bio} countLabel={countLabel} />
          <p className="-mt-4 text-xs text-slate">{t("bioExample")}</p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="yearsExperience" className="mb-1.5 block text-sm font-semibold text-navy">
                {t("experienceLabel")}
              </label>
              <Input id="yearsExperience" name="yearsExperience" type="number" min={0} max={60} defaultValue={v.yearsExperience} required aria-invalid={Boolean(fe.yearsExperience)} />
              <FieldError id="yearsExperience-error" message={fe.yearsExperience} />
            </div>
            <div>
              <label htmlFor="city" className="mb-1.5 block text-sm font-semibold text-navy">
                {t("cityLabel")}
              </label>
              <Input id="city" name="city" defaultValue={v.city} required aria-invalid={Boolean(fe.city)} />
              <FieldError id="city-error" message={fe.city} />
            </div>
            <div>
              <label htmlFor="province" className="mb-1.5 block text-sm font-semibold text-navy">
                {t("provinceLabel")}
              </label>
              <ProvinceSelect defaultValue={v.province} required />
              <FieldError id="province-error" message={fe.province} />
            </div>
            <div>
              <label htmlFor="dateOfBirth" className="mb-1.5 block text-sm font-semibold text-navy">
                {t("dateOfBirthLabel")}
              </label>
              <Input id="dateOfBirth" name="dateOfBirth" type="date" defaultValue={v.dateOfBirth} required aria-invalid={Boolean(fe.dateOfBirth)} />
              <p className="mt-1.5 text-xs text-slate">{t("dateOfBirthHint")}</p>
              <FieldError id="dateOfBirth-error" message={fe.dateOfBirth} />
            </div>
          </div>
        </>
      )}

      {showTeaching && (
        <>
          {part === "all" && (
            <div className="border-t border-border pt-6">
              <h3 className="text-base font-extrabold text-text-primary">{t("teachingSectionTitle")}</h3>
              <p className="mt-1 text-sm text-text-secondary">{t("teachingSectionDescription")}</p>
            </div>
          )}

          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold text-navy">{t("subjectsLabel")}</legend>
            <CheckboxGroup name="subjectSlugs" defaultValue={v.subjectSlugs} options={subjects.map((s) => ({ value: s.slug, label: tSubjects(s.slug) }))} />
            <FieldError id="subjectSlugs-error" message={fe.subjectSlugs} />
          </fieldset>

          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold text-navy">{t("levelsLabel")}</legend>
            <CheckboxGroup name="levelSlugs" defaultValue={v.levelSlugs} options={levelSlugs.map((slug) => ({ value: slug, label: tLevels(slug) }))} />
            <FieldError id="levelSlugs-error" message={fe.levelSlugs} />
          </fieldset>

          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold text-navy">{t("languagesLabel")}</legend>
            <CheckboxGroup name="languages" defaultValue={v.languages} options={languageOptions.map((lang) => ({ value: lang, label: tLanguages(lang) }))} />
            <FieldError id="languages-error" message={fe.languages} />
          </fieldset>

          <fieldset>
            <legend className="mb-1.5 text-sm font-semibold text-navy">{t("modeLabel")}</legend>
            <div className="flex flex-wrap gap-2">
              {(["ONLINE", "IN_PERSON", "BOTH"] as const).map((mode) => (
                <label
                  key={mode}
                  className="flex cursor-pointer items-center gap-2 rounded-md border border-neutral-300 px-3 py-2 text-sm font-semibold text-navy has-[:checked]:border-blue has-[:checked]:bg-blue/5 has-[:checked]:text-blue"
                >
                  <input type="radio" name="learningMode" value={mode} defaultChecked={v.learningMode === mode} className="sr-only" />
                  {tMode(mode === "ONLINE" ? "online" : mode === "IN_PERSON" ? "in-person" : "both")}
                </label>
              ))}
            </div>
            <FieldError id="learningMode-error" message={fe.learningMode} />
          </fieldset>

          <p className="rounded-md bg-blue/5 px-4 py-3 text-sm text-slate">{t("pricingNote")}</p>
        </>
      )}

      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="part" value={part} />

      <div className="flex flex-wrap items-center gap-3 border-t border-neutral-200 pt-6">
        <Button type="submit" disabled={pending}>
          {pending ? t("saving") : part === "all" ? t("saveDraft") : t("saveAndContinue")}
        </Button>
        {!isDraft && (
          <Badge variant={applicationStatus === "APPROVED" ? "mint" : "outline"}>
            {tStatus(applicationStatus)}
          </Badge>
        )}
      </div>
    </form>
  );
}
