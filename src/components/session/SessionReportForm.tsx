"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { ClipboardCheck } from "lucide-react";
import { Surface } from "@/components/ui/Surface";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Form";
import { cn } from "@/lib/utils";
import { submitSessionReportAction, type SessionReportFormState } from "@/lib/actions/sessionReports";

const UNDERSTANDING = ["MASTERED", "PROGRESSING", "NEEDS_REVIEW"] as const;

/** SESSION-REPORT1 — the tutor's post-session report for the learner's parent(s). */
export function SessionReportForm({ bookingId, learnerFirstName }: { bookingId: string; learnerFirstName: string }) {
  const t = useTranslations("sessionReport");
  const [state, action, pending] = useActionState<SessionReportFormState, FormData>(submitSessionReportAction, undefined);
  const [engagement, setEngagement] = useState<number | null>(null);
  const [understanding, setUnderstanding] = useState<string | null>(null);
  const [homeworkGiven, setHomeworkGiven] = useState<"yes" | "no" | null>(null);

  if (state?.ok) {
    return (
      <Surface id="session-report" className="border-2 border-success/30" aria-live="polite">
        <p className="flex items-center gap-2 font-bold text-success">
          <ClipboardCheck className="size-5" aria-hidden="true" />
          {t("form.sent", { name: learnerFirstName })}
        </p>
      </Surface>
    );
  }

  const choice = (active: boolean) =>
    cn(
      "rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
      active ? "border-blue bg-blue text-white" : "border-neutral-200 bg-white text-navy hover:border-neutral-300"
    );

  return (
    <Surface id="session-report" className="border-2 border-coral/40" aria-labelledby="session-report-title">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue">
          <ClipboardCheck className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h2 id="session-report-title" className="text-lg font-extrabold text-navy">{t("form.title")}</h2>
          <p className="mt-1 text-sm leading-6 text-text-secondary">{t("form.description", { name: learnerFirstName })}</p>
        </div>
      </div>

      <form action={action} className="mt-5 space-y-5">
        <input type="hidden" name="bookingId" value={bookingId} />
        <input type="hidden" name="engagement" value={engagement ?? ""} />
        <input type="hidden" name="understanding" value={understanding ?? ""} />
        <input type="hidden" name="homeworkGiven" value={homeworkGiven ?? ""} />

        <label className="block text-sm font-semibold text-navy">
          {t("form.topics")}
          <Input name="topics" required maxLength={300} className="mt-1.5" placeholder={t("form.topicsPlaceholder")} />
        </label>

        <fieldset>
          <legend className="text-sm font-semibold text-navy">{t("form.engagement", { name: learnerFirstName })}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" aria-pressed={engagement === n} className={choice(engagement === n)} onClick={() => setEngagement(n)}>
                {n} · {t(`engagementScale.${n}`)}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold text-navy">{t("form.understanding")}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {UNDERSTANDING.map((u) => (
              <button key={u} type="button" aria-pressed={understanding === u} className={choice(understanding === u)} onClick={() => setUnderstanding(u)}>
                {t(`understandingScale.${u}`)}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold text-navy">{t("form.homeworkQuestion")}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["yes", "no"] as const).map((v) => (
              <button key={v} type="button" aria-pressed={homeworkGiven === v} className={choice(homeworkGiven === v)} onClick={() => setHomeworkGiven(v)}>
                {t(`form.${v}`)}
              </button>
            ))}
          </div>
          {homeworkGiven === "yes" && (
            <Input name="homework" maxLength={1000} className="mt-2" placeholder={t("form.homeworkPlaceholder")} required />
          )}
        </fieldset>

        <label className="block text-sm font-semibold text-navy">
          {t("form.summary")}
          <Textarea name="summary" required minLength={20} maxLength={4000} className="mt-1.5 min-h-32" placeholder={t("form.summaryPlaceholder", { name: learnerFirstName })} />
        </label>

        <label className="block text-sm font-semibold text-navy">
          {t("form.nextSteps")}
          <Input name="nextSteps" maxLength={1000} className="mt-1.5" placeholder={t("form.nextStepsPlaceholder")} />
        </label>

        {state?.error && (
          <p role="alert" className="rounded-xl bg-error-light p-3 text-sm font-semibold text-error">
            {t.has(`errors.${state.error}`) ? t(`errors.${state.error}`) : t("errors.unexpected")}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" disabled={pending || engagement === null || understanding === null || homeworkGiven === null}>
            {pending ? t("form.sending") : t("form.submit")}
          </Button>
          <p className="text-xs text-text-muted">{t("form.privacy")}</p>
        </div>
      </form>
    </Surface>
  );
}
