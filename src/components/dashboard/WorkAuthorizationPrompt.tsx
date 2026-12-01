"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ShieldAlert } from "lucide-react";
import { Alert } from "@/components/ui/Feedback";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";

const SEEN_KEY = "ft-work-authorization-prompt-seen";

/**
 * WORKAUTH1 — for tutors who already submitted their application (approved
 * ones included) but have not yet declared their right to work in Canada or
 * uploaded the proof: a priority pop-up as soon as they open their
 * dashboard (once per browser session) and a banner that stays until done.
 */
export function WorkAuthorizationPrompt({ approved }: { approved: boolean }) {
  const t = useTranslations("dashboard.tutor.workAuthorization");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    // Opened after mount so server and client render alike.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!seen) setOpen(true);
  }, []);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
  };
  const description = approved ? t("descriptionApproved") : t("description");

  return (
    <>
      <Alert tone="error" title={t("title")} className="mt-6">
        <p>{description}</p>
        <Button href="/tutor/documents#work-authorization-title" size="sm" className="mt-4">
          {t("cta")}
        </Button>
      </Alert>
      <Dialog
        open={open}
        onClose={close}
        closeLabel={t("later")}
        title={
          <span className="flex items-center gap-2">
            <ShieldAlert className="size-6 text-error" aria-hidden="true" />
            {t("title")}
          </span>
        }
        description={description}
        actions={
          <>
            <Button type="button" variant="outline" onClick={close}>{t("later")}</Button>
            <Button href="/tutor/documents#work-authorization-title" onClick={close}>{t("cta")}</Button>
          </>
        }
      >
        <p className="rounded-xl bg-blue-50 p-4 text-sm font-semibold text-navy">{t("proofs")}</p>
      </Dialog>
    </>
  );
}
