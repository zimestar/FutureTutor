"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Gift, Send } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { inviteColleagueAction } from "@/lib/actions/tutorReferrals";

export interface TutorReferralRow {
  id: string;
  inviteeEmail: string;
  status: "INVITED" | "SIGNED_UP" | "APPROVED" | "QUALIFIED" | "REWARDED" | "CANCELLED";
  invitedAt: string;
  rewardCents: number;
}

/** REFERRAL1 — "Invite a colleague" on the approved tutor's dashboard. */
export function TutorReferralCard({ referrals, bonusCents, qualifyingSessions }: { referrals: TutorReferralRow[]; bonusCents: number; qualifyingSessions: number }) {
  const t = useTranslations("tutorReferrals");
  const locale = useLocale();
  const [state, action, pending] = useActionState(inviteColleagueAction, undefined);
  const money = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
  const day = new Intl.DateTimeFormat(locale === "fr" ? "fr-CA" : "en-CA", { dateStyle: "medium" });
  const bonus = money.format(bonusCents / 100);

  return (
    <section className="relative mt-5 overflow-clip rounded-3xl bg-gradient-to-br from-navy via-[#13284a] to-blue p-6 text-white shadow-(--shadow-pop) md:p-8" aria-labelledby="referral-title">
      <span aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-coral/25 blur-3xl" />
      <div className="relative grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-bold uppercase tracking-[0.08em]">
            <Gift className="size-3.5 text-sun-ink" aria-hidden="true" />
            {t("badge")}
          </span>
          <h2 id="referral-title" className="mt-3 text-2xl font-extrabold tracking-tight">{t("title", { bonus })}</h2>
          <p className="mt-2 text-white/80">{t("description", { bonus, sessions: qualifyingSessions })}</p>
          <form action={action} className="mt-5 flex flex-col gap-2 sm:flex-row">
            <label htmlFor="referral-email" className="sr-only">{t("emailLabel")}</label>
            <Input id="referral-email" name="email" type="email" required placeholder={t("emailPlaceholder")} className="bg-white text-navy" key={state?.ok ? state.email : "form"} />
            <Button type="submit" disabled={pending} className="shrink-0 bg-white text-navy hover:bg-blue-50">
              <Send className="size-4" aria-hidden="true" />
              {pending ? t("sending") : t("send")}
            </Button>
          </form>
          {state && (
            <p role="status" className={state.ok ? "mt-2 text-sm font-semibold text-emerald-300" : "mt-2 text-sm font-semibold text-sun-ink"}>
              {state.ok ? t("sent", { email: state.email ?? "" }) : t(`errors.${state.error}`)}
            </p>
          )}
          <p className="mt-3 text-xs text-white/60">{t("note")}</p>
        </div>

        <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
          <p className="text-sm font-bold">{t("listTitle")}</p>
          {referrals.length === 0 ? (
            <p className="mt-2 text-sm text-white/70">{t("empty")}</p>
          ) : (
            <ul className="mt-3 flex flex-col gap-2">
              {referrals.map((referral) => (
                <li key={referral.id} className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-3 py-2">
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{referral.inviteeEmail}</span>
                    <span className="block text-xs text-white/60">{day.format(new Date(referral.invitedAt))}</span>
                  </span>
                  <Badge variant={referral.status === "REWARDED" || referral.status === "QUALIFIED" ? "mint" : "outline"} className="shrink-0 border-white/30 bg-white/10 text-white">
                    {t(`statuses.${referral.status}`, { bonus: money.format(referral.rewardCents / 100) })}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
