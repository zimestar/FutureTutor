"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { submitPlatformExamAction } from "@/lib/actions/tutorExam";
import type { ExamQuestion } from "@/lib/exam/examQuestions";

export function TutorExamForm({ questions, drawToken }: { questions: ExamQuestion[]; drawToken?: string }) {
  const t = useTranslations("tutorExam");
  const [state, formAction, pending] = useActionState(submitPlatformExamAction, undefined);

  if (state?.success) {
    // TUTOR-AUTO1 — a pass opens the online interview; a fail can be retried right away with a new draw.
    return (
      <div className={`rounded-3xl p-6 ${state.passed ? "bg-mint-50" : "bg-coral-50"}`}>
        <p className={`text-lg font-extrabold ${state.passed ? "text-emerald-700" : "text-[#c2410c]"}`}>
          {state.passed ? t("passed", { score: state.score ?? 0 }) : t("failed", { score: state.score ?? 0 })}
        </p>
        <p className="mt-2 text-sm text-navy">{state.passed ? t("nextInterview") : t("retryHint")}</p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          {state.passed ? (
            <Button href="/tutor/interview">{t("goInterview")}</Button>
          ) : (
            <>
              <Button type="button" onClick={() => window.location.reload()}>{t("retryNow")}</Button>
              <Button href="/tutor/training" variant="outline">{t("reviewModules")}</Button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <input type="hidden" name="startedAt" value={new Date().toISOString()} />
      {drawToken && <input type="hidden" name="drawToken" value={drawToken} />}
      {state?.error && (
        <p role="alert" className="rounded-md bg-error-light px-4 py-3 text-sm font-semibold text-error">
          {state.error}
        </p>
      )}
      {questions.map((question, i) => (
        <fieldset key={question.id} className="rounded-lg border border-neutral-200 p-4">
          <legend className="px-1 text-sm font-semibold text-navy">
            {i + 1}. {question.text}
          </legend>
          <div className="mt-3 flex flex-col gap-2">
            {question.options.map((option) => (
              <label key={option.id} className="flex cursor-pointer items-start gap-2 text-sm text-navy">
                <input
                  type="radio"
                  name={`answer-${question.id}`}
                  value={option.id}
                  required
                  className="mt-1"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <Button type="submit" disabled={pending}>
        {pending ? t("submitting") : t("submit")}
      </Button>
    </form>
  );
}
