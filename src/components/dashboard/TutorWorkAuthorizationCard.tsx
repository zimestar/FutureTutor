"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { AlertTriangle, CheckCircle2, Circle, ShieldCheck } from "lucide-react";
import { Surface } from "@/components/ui/Surface";
import { Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { saveWorkAuthorizationAction, type WorkAuthorizationState } from "@/lib/actions/tutorDocuments";

export const WORK_AUTHORIZATION_OPTIONS = ["CITIZEN", "PERMANENT_RESIDENT", "STUDY_PERMIT", "WORK_PERMIT", "NOT_AUTHORIZED"] as const;
export type WorkAuthorizationValue = (typeof WORK_AUTHORIZATION_OPTIONS)[number];

/**
 * WORKAUTH1 — "Do you have the right to work in Canada?" plus the proof that
 * goes with the answer. Shown above the document upload on /tutor/documents
 * and in the documents section of /tutor/profile.
 */
export function TutorWorkAuthorizationCard({
  status,
  proofUploaded,
  proofApproved,
}: {
  status: WorkAuthorizationValue | null;
  proofUploaded: boolean;
  proofApproved: boolean;
}) {
  const t = useTranslations("tutorDocuments.workAuthorization");
  const [state, action, pending] = useActionState<WorkAuthorizationState, FormData>(saveWorkAuthorizationAction, undefined);
  const [value, setValue] = useState<string>(status ?? "");
  const saved = status;
  const authorized = saved !== null && saved !== "NOT_AUTHORIZED";
  const complete = authorized && proofUploaded;

  return (
    <Surface
      id="work-authorization-title"
      className={complete ? "mt-6 max-w-4xl" : "mt-6 max-w-4xl border-2 border-coral/40"}
      padding="lg"
      aria-labelledby="work-authorization-heading"
    >
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 id="work-authorization-heading" className="text-lg font-extrabold text-text-primary">{t("title")}</h2>
          <p className="mt-1 text-sm leading-6 text-text-secondary">{t("description")}</p>
        </div>
      </div>

      <form action={action} className="mt-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <label className="block text-sm font-semibold text-navy">
          {t("question")}
          <Select
            name="workAuthorizationStatus"
            required
            className="mt-1.5"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              // Save as soon as an answer is picked: a forgotten "Save" click
              // used to leave an uploaded proof without a declared status.
              if (e.target.value && e.target.value !== saved) e.currentTarget.form?.requestSubmit();
            }}
          >
            <option value="" disabled>{t("choose")}</option>
            {WORK_AUTHORIZATION_OPTIONS.map((option) => (
              <option key={option} value={option}>{t(`options.${option}`)}</option>
            ))}
          </Select>
        </label>
        <Button type="submit" variant="outline" disabled={pending || !value || value === saved}>{t("save")}</Button>
      </form>
      {state?.error && <p role="alert" className="mt-2 text-sm font-semibold text-error">{state.error}</p>}
      {state?.success && <p role="status" className="mt-2 text-sm font-semibold text-success">{t("saved")}</p>}

      {saved === "NOT_AUTHORIZED" ? (
        <p className="mt-4 flex items-start gap-2 rounded-xl bg-error-light p-4 text-sm font-semibold text-error">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t("notAuthorized")}
        </p>
      ) : (
        <div className="mt-4 rounded-xl bg-surface-subtle p-4 text-sm">
          <p className="font-semibold text-navy">{t("proofTitle")}</p>
          <p className="mt-1 leading-6 text-text-secondary">{saved ? t(`proofFor.${saved}`) : t("proofGeneric")}</p>
          <p className="mt-3 flex items-center gap-2">
            {proofUploaded ? (
              <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
            ) : (
              <Circle className="size-4 text-neutral-400" aria-hidden="true" />
            )}
            <span className={proofUploaded ? "text-text-primary" : "text-text-secondary"}>
              {proofApproved ? t("proofApproved") : proofUploaded ? t("proofUploaded") : t("proofMissing")}
            </span>
          </p>
          {!proofUploaded && <p className="mt-2 text-xs leading-5 text-text-muted">{t("howToUpload")}</p>}
        </div>
      )}
    </Surface>
  );
}
