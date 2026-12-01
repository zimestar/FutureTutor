"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { CalendarDays, CheckCircle2, PartyPopper, WalletCards } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Surface } from "@/components/ui/Surface";
import { cn } from "@/lib/utils";

export type TutorSetupStep = "availability" | "payouts";

/**
 * TUTOR-AUTO1 — right after approval the tutor is guided, one step at a time,
 * through what makes them bookable: availability first, then Stripe payouts.
 * A welcome pop-up opens once per browser session while setup is unfinished,
 * and a checklist stays on the dashboard until both steps are done.
 */
export function TutorSetupGuide({
  availabilityDone,
  payoutsDone,
  payoutsNeedVerification = false,
  allowPopup = true,
}: {
  availabilityDone: boolean;
  payoutsDone: boolean;
  /** Stripe asked for more information (identity check) after submission. */
  payoutsNeedVerification?: boolean;
  /** False while a higher-priority prompt (right to work) is shown. */
  allowPopup?: boolean;
}) {
  const t = useTranslations("dashboard.tutor.setup");
  const next: TutorSetupStep | null = !availabilityDone ? "availability" : !payoutsDone ? "payouts" : null;
  const [open, setOpen] = useState(false);
  const storageKey = `ft-tutor-setup-seen-${next}`;

  useEffect(() => {
    if (!next || !allowPopup) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(storageKey) === "1";
    } catch {}
    // Shown once per session and per remaining step, after mount (no SSR mismatch).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!seen) setOpen(true);
  }, [next, storageKey, allowPopup]);

  if (!next) return null;

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch {}
  };
  const steps = [
    { key: "availability" as const, done: availabilityDone, href: "/tutor/availability", icon: CalendarDays },
    { key: "payouts" as const, done: payoutsDone, href: "/tutor/payouts", icon: WalletCards },
  ];
  const first = !availabilityDone && !payoutsDone;

  return (
    <>
      <Surface className="mt-6 border-2 border-blue/25 bg-blue-50" aria-labelledby="tutor-setup-title">
        <h2 id="tutor-setup-title" className="text-lg font-extrabold text-text-primary">{t("title")}</h2>
        <p className="mt-1 text-sm leading-6 text-text-secondary">{t("description")}</p>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const current = step.key === next;
            return (
              <li key={step.key} className={cn("rounded-2xl border bg-white p-4", current ? "border-blue ring-2 ring-blue/20" : "border-neutral-200")}>
                <div className="flex items-center gap-3">
                  <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", step.done ? "bg-mint text-white" : current ? "bg-blue text-white" : "bg-neutral-100 text-text-muted")}>
                    {step.done ? <CheckCircle2 className="size-5" aria-hidden="true" /> : <Icon className="size-5" aria-hidden="true" />}
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-text-muted">{t("stepLabel", { number: i + 1 })}</p>
                    <p className="font-bold text-text-primary">{t(`steps.${step.key}.title`)}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-text-secondary">
                  {step.done ? t("done") : step.key === "payouts" && payoutsNeedVerification ? t("steps.payouts.verificationDescription") : t(`steps.${step.key}.description`)}
                </p>
                {current && (
                  <Button href={step.href} size="sm" className="mt-4">
                    {step.key === "payouts" && payoutsNeedVerification ? t("steps.payouts.verificationCta") : t(`steps.${step.key}.cta`)}
                  </Button>
                )}
              </li>
            );
          })}
        </ol>
      </Surface>

      <Dialog
        open={open}
        onClose={close}
        closeLabel={t("close")}
        title={
          <span className="flex items-center gap-2">
            <PartyPopper className="size-6 text-coral" aria-hidden="true" />
            {first ? t("popup.congratsTitle") : t("popup.nextTitle")}
          </span>
        }
        description={first ? t("popup.congratsDescription") : t("popup.nextDescription")}
        actions={
          <>
            <Button type="button" variant="outline" onClick={close}>{t("popup.later")}</Button>
            <Button href={next === "availability" ? "/tutor/availability" : "/tutor/payouts"} onClick={close}>
              {t(`steps.${next}.cta`)}
            </Button>
          </>
        }
      >
        <p className="rounded-xl bg-blue-50 p-4 text-sm font-semibold text-navy">{t(`steps.${next}.description`)}</p>
      </Dialog>
    </>
  );
}
