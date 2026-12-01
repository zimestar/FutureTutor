"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { submitTutorApplicationAction } from "@/lib/actions/tutorProfile";

/**
 * TUTOR-AUTO1 — last block of the profile page for a DRAFT application.
 * Shows what is still missing (saved profile, one transcript/diploma/degree)
 * and only enables submission once both are there, so the candidate is never
 * sent back with an error for a step the page had not shown yet.
 */
export function TutorApplicationSubmitPanel({
  profileComplete,
  hasEducationDocument,
  hasWorkAuthorization,
}: {
  profileComplete: boolean;
  hasEducationDocument: boolean;
  /** WORKAUTH1 — declared right to work in Canada + proof uploaded. */
  hasWorkAuthorization: boolean;
}) {
  const t = useTranslations("tutorProfileForm");
  const locale = useLocale();
  const [state, formAction, pending] = useActionState(submitTutorApplicationAction, undefined);
  const ready = profileComplete && hasEducationDocument && hasWorkAuthorization;

  const checks = [
    { done: profileComplete, label: t("submitPanel.checkProfile"), href: "#profile-identity-title" },
    { done: hasEducationDocument, label: t("submitPanel.checkDocument"), href: "#profile-documents-title" },
    { done: hasWorkAuthorization, label: t("submitPanel.checkWorkAuthorization"), href: "#work-authorization-title" },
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
                <a href={check.href} className="ml-2 font-semibold text-blue hover:text-blue-hover">
                  {t("submitPanel.goThere")}
                </a>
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

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={!ready || pending}>
          {t("submitForReview")}
        </Button>
        <p className="text-sm text-text-secondary">{ready ? t("submitPanel.ready") : t("submitPanel.notReady")}</p>
      </div>
    </form>
  );
}
