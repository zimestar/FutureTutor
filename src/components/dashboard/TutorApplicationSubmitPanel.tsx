"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { submitTutorApplicationAction } from "@/lib/actions/tutorProfile";

/**
 * TUTOR-AUTO1 / ONBOARD1 — step 3 of a new application. Lists the two profile
 * steps and only enables submission once both are saved. Documents are no
 * longer asked for here: they come before the online interview (ONBOARD1).
 */
export function TutorApplicationSubmitPanel({
  aboutComplete,
  teachingComplete,
}: {
  aboutComplete: boolean;
  teachingComplete: boolean;
}) {
  const t = useTranslations("tutorProfileForm");
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(submitTutorApplicationAction, undefined);
  const ready = aboutComplete && teachingComplete;

  const checks = [
    { done: aboutComplete, label: t("submitPanel.checkAbout"), href: "/tutor/profile?step=about" },
    { done: teachingComplete, label: t("submitPanel.checkTeaching"), href: "/tutor/profile?step=teaching" },
  ];

  return (
    <form action={formAction} className="flex flex-col gap-5">
      {state?.error && (
        <p role="alert" className="rounded-md bg-error-light px-4 py-3 text-sm font-semibold text-error">
          {state.error}
        </p>
      )}

      <ul className="flex flex-col gap-3">
        {checks.map((check) => (
          <li key={check.label} className="flex items-start gap-3 text-sm">
            {check.done ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden />
            ) : (
              <Circle className="mt-0.5 h-5 w-5 shrink-0 text-neutral-400" aria-hidden />
            )}
            <span className={check.done ? "text-text-primary" : "text-text-secondary"}>
              {check.label}
              <span className="sr-only"> — {check.done ? t("submitPanel.done") : t("submitPanel.todo")}</span>
              {!check.done && (
                <Link href={check.href} className="ml-2 font-semibold text-blue hover:text-blue-hover">
                  {t("submitPanel.goThere")}
                </Link>
              )}
            </span>
          </li>
        ))}
      </ul>

      <input type="hidden" name="locale" value={locale} />

      <label className="flex items-start gap-3 rounded-md border border-neutral-200 bg-surface-subtle px-4 py-3 text-sm text-slate">
        <input type="checkbox" name="tutorAgreementAccepted" value="true" required disabled={!ready} className="mt-0.5" />
        <span>
          {t("tutorAgreementPrefix")}{/['’]$/.test(t("tutorAgreementPrefix")) ? "" : " "}
          <Link href="/tutor-agreement" target="_blank" className="font-semibold text-blue hover:text-blue-hover">
            {t("tutorAgreementLink")}
          </Link>
          .
        </span>
      </label>

      <p className="rounded-md bg-blue/5 px-4 py-3 text-sm text-slate">{t("submitPanel.documentsLater")}</p>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={!ready || pending}>
          {t("submitForReview")}
        </Button>
        <p className="text-sm text-text-secondary">{ready ? t("submitPanel.ready") : t("submitPanel.notReady")}</p>
      </div>
    </form>
  );
}
