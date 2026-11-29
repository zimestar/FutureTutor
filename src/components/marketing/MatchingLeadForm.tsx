"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import { Input, Select } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Form";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Feedback";
import { Link } from "@/i18n/navigation";
import { submitMatchingLeadAction } from "@/lib/actions/matchingLeads";
import { MATCHING_LEAD_LEVELS, MATCHING_LEAD_LONG_TEXT_MAX, MATCHING_LEAD_TEXT_MAX } from "@/schemas/matchingLeads";

export interface MatchingLeadFormDefaults {
  contactName?: string;
  contactEmail?: string;
  requesterRole?: "PARENT" | "STUDENT";
  subjectSlug?: string;
  levelSlug?: string;
  tutoringMode?: "ONLINE" | "IN_PERSON" | "BOTH";
}

const labelClass = "mb-1.5 block text-sm font-semibold text-navy";

/** MATCHING-LEADS1 — "I can't find a tutor": the family's needs, sent to the matching team. */
export function MatchingLeadForm({ subjects, defaults }: { subjects: Array<{ slug: string; label: string }>; defaults: MatchingLeadFormDefaults }) {
  const t = useTranslations("matchingRequest");
  const tLevels = useTranslations("gradeLevels");
  const [state, formAction, pending] = useActionState(submitMatchingLeadAction, undefined);
  const [mode, setMode] = useState(defaults.tutoringMode ?? "ONLINE");
  const [role, setRole] = useState(defaults.requesterRole ?? "PARENT");

  if (state?.sent) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-mint/30 bg-mint-50 px-6 py-10 text-center" role="status">
        <CheckCircle2 className="size-12 text-mint" aria-hidden="true" />
        <h2 className="text-2xl font-extrabold tracking-tight text-navy">{t("sentTitle")}</h2>
        <p className="max-w-md text-neutral-700">{t("sentBody")}</p>
        <Button href="/find-tutors" variant="outline">{t("backToSearch")}</Button>
      </div>
    );
  }

  const fieldError = (name: string) => (state?.error === "invalid" && state.field === name ? t(`errors.field.${name}`) : null);

  return (
    <form action={formAction} className="flex flex-col gap-6">
      {state?.error && (
        <Alert tone="error">{state.error === "rateLimited" ? t("errors.rateLimited") : fieldError(state.field ?? "") ?? t("errors.invalid")}</Alert>
      )}

      {/* Honeypot — hidden from people, filled only by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="ml-website">Website</label>
        <input id="ml-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-2 text-base font-bold text-navy">{t("sections.who")}</legend>
        <div className="grid grid-cols-2 gap-3">
          {(["PARENT", "STUDENT"] as const).map((value) => (
            <label
              key={value}
              className={`flex cursor-pointer items-center justify-center rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${role === value ? "border-blue bg-blue-50 text-blue" : "border-neutral-200 bg-white text-navy hover:border-blue/40"}`}
            >
              <input type="radio" name="requesterRole" value={value} checked={role === value} onChange={() => setRole(value)} className="sr-only" />
              {t(`roles.${value}`)}
            </label>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ml-name" className={labelClass}>{t("contactName")}</label>
            <Input id="ml-name" name="contactName" required maxLength={MATCHING_LEAD_TEXT_MAX} defaultValue={defaults.contactName} autoComplete="name" />
          </div>
          <div>
            <label htmlFor="ml-email" className={labelClass}>{t("contactEmail")}</label>
            <Input id="ml-email" name="contactEmail" type="email" required defaultValue={defaults.contactEmail} autoComplete="email" />
          </div>
          <div>
            <label htmlFor="ml-phone" className={labelClass}>{t("contactPhone")} <span className="font-normal text-slate">{t("optional")}</span></label>
            <Input id="ml-phone" name="contactPhone" type="tel" maxLength={30} autoComplete="tel" placeholder="780 555-0123" />
          </div>
          {role === "PARENT" && (
            <div>
              <label htmlFor="ml-student" className={labelClass}>{t("studentName")} <span className="font-normal text-slate">{t("optional")}</span></label>
              <Input id="ml-student" name="studentName" maxLength={MATCHING_LEAD_TEXT_MAX} />
            </div>
          )}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-2 text-base font-bold text-navy">{t("sections.need")}</legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ml-subject" className={labelClass}>{t("subject")}</label>
            <Select id="ml-subject" name="subjectSlug" defaultValue={defaults.subjectSlug ?? ""}>
              <option value="">{t("subjectOther")}</option>
              {subjects.map((subject) => (
                <option key={subject.slug} value={subject.slug}>{subject.label}</option>
              ))}
            </Select>
          </div>
          <div>
            <label htmlFor="ml-subject-text" className={labelClass}>{t("subjectText")} <span className="font-normal text-slate">{t("optional")}</span></label>
            <Input id="ml-subject-text" name="subjectText" maxLength={MATCHING_LEAD_TEXT_MAX} placeholder={t("subjectTextPlaceholder")} />
          </div>
          <div>
            <label htmlFor="ml-level" className={labelClass}>{t("level")}</label>
            <Select id="ml-level" name="levelSlug" defaultValue={defaults.levelSlug ?? ""}>
              <option value="">{t("levelUnknown")}</option>
              {MATCHING_LEAD_LEVELS.map((level) => (
                <option key={level} value={level}>{tLevels(level)}</option>
              ))}
            </Select>
          </div>
          <div>
            <label htmlFor="ml-mode" className={labelClass}>{t("mode")}</label>
            <Select id="ml-mode" name="tutoringMode" value={mode} onChange={(event) => setMode(event.target.value as typeof mode)}>
              {(["ONLINE", "IN_PERSON", "BOTH"] as const).map((value) => (
                <option key={value} value={value}>{t(`modes.${value}`)}</option>
              ))}
            </Select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ml-city" className={labelClass}>
              {t("city")} {mode === "ONLINE" && <span className="font-normal text-slate">{t("optional")}</span>}
            </label>
            <Input id="ml-city" name="city" required={mode !== "ONLINE"} maxLength={MATCHING_LEAD_TEXT_MAX} placeholder={t("cityPlaceholder")} autoComplete="address-level2" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ml-availability" className={labelClass}>{t("availability")} <span className="font-normal text-slate">{t("optional")}</span></label>
            <Textarea id="ml-availability" name="availability" rows={2} maxLength={MATCHING_LEAD_LONG_TEXT_MAX} placeholder={t("availabilityPlaceholder")} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ml-message" className={labelClass}>{t("message")} <span className="font-normal text-slate">{t("optional")}</span></label>
            <Textarea id="ml-message" name="message" rows={4} maxLength={MATCHING_LEAD_LONG_TEXT_MAX} placeholder={t("messagePlaceholder")} />
          </div>
        </div>
      </fieldset>

      <label className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-off-white p-4 text-sm text-neutral-700">
        <input type="checkbox" name="consent" required className="mt-0.5 size-4 shrink-0" />
        <span>
          {t.rich("consent", { privacy: (chunks) => <Link href="/privacy" className="font-semibold text-blue underline-offset-2 hover:underline">{chunks}</Link> })}
        </span>
      </label>

      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate">{t("promise")}</p>
        <Button type="submit" disabled={pending} className="sm:min-w-56">
          {pending ? t("sending") : t("submit")}
        </Button>
      </div>
    </form>
  );
}
