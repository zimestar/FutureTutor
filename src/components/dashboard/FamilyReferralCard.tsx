"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, Copy, Gift, Share2 } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

/** Same key the booking box reads (BookingWidget PROMO_STORAGE_KEY). */
const PROMO_STORAGE_KEY = "ft-promo-code";

export interface FamilyCodeDto {
  code: string;
  amountCents: number;
  endsAt: string | null;
  used: boolean;
  expired: boolean;
}

export interface FamilyReferralDto {
  id: string;
  firstName: string;
  status: "SIGNED_UP" | "QUALIFIED" | "CANCELLED";
  signedUpAt: string;
  reward: FamilyCodeDto | null;
}

/**
 * FAMILY-REFERRAL1 — "Invite a family" on the parent / student dashboard:
 * the personal link, the welcome code (if this family was referred) and the
 * families already referred with their thank-you codes.
 */
export function FamilyReferralCard({ link, welcome, referrals, welcomeCents, rewardCents }: { link: string; welcome: FamilyCodeDto | null; referrals: FamilyReferralDto[]; welcomeCents: number; rewardCents: number }) {
  const t = useTranslations("familyReferrals");
  const locale = useLocale();
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const money = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
  const day = new Intl.DateTimeFormat(locale === "fr" ? "fr-CA" : "en-CA", { dateStyle: "medium" });
  const welcomeAmount = money.format(welcomeCents / 100);
  const rewardAmount = money.format(rewardCents / 100);

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  async function share() {
    const text = t("shareText", { amount: welcomeAmount });
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "FutureTutor", text, url: link });
        return;
      } catch {
        // Cancelled or unavailable: fall back to copying.
      }
    }
    await copy();
  }

  function applyCode(code: string) {
    try {
      window.localStorage.setItem(PROMO_STORAGE_KEY, code);
    } catch {
      // Private mode: the family can still type the code.
    }
    router.push("/dashboard/find-tutors");
  }

  const usableWelcome = welcome && !welcome.used && !welcome.expired ? welcome : null;

  return (
    <section className="mt-8 rounded-3xl border border-sun-100 bg-sun-50 p-6 md:p-8" aria-labelledby="family-referral-title">
      {usableWelcome && (
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-mint-100 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-navy">{t("welcome.title", { amount: money.format(usableWelcome.amountCents / 100) })}</p>
            <p className="mt-1 text-sm text-text-secondary">
              {t("welcome.description")} <span className="font-mono font-bold text-navy">{usableWelcome.code}</span>
              {usableWelcome.endsAt && <> · {t("validUntil", { date: day.format(new Date(usableWelcome.endsAt)) })}</>}
            </p>
          </div>
          <Button size="sm" className="shrink-0" onClick={() => applyCode(usableWelcome.code)}>{t("useCode")}</Button>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="flex size-11 items-center justify-center rounded-2xl bg-sun text-navy"><Gift className="size-5" aria-hidden="true" /></span>
          <h2 id="family-referral-title" className="mt-4 text-xl font-bold text-navy">{t("title", { amount: rewardAmount })}</h2>
          <p className="mt-2 leading-7 text-text-secondary">{t("description", { welcome: welcomeAmount, reward: rewardAmount })}</p>
          <label htmlFor="family-referral-link" className="mt-5 block text-sm font-bold text-navy">{t("linkLabel")}</label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input id="family-referral-link" readOnly value={link} onFocus={(event) => event.currentTarget.select()} className="min-h-11 w-full min-w-0 rounded-xl border border-border bg-white px-3 text-sm text-navy" />
            <Button variant="outline" className="shrink-0 bg-white" onClick={copy}>
              {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
              {copied ? t("copied") : t("copy")}
            </Button>
            <Button className="shrink-0" onClick={share}>
              <Share2 className="size-4" aria-hidden="true" />
              {t("share")}
            </Button>
          </div>
          <p className="mt-3 text-xs leading-5 text-text-muted">{t("note")}</p>
        </div>

        <div className="rounded-2xl bg-white p-5">
          <p className="font-bold text-navy">{t("listTitle")}</p>
          {referrals.length === 0 ? (
            <p className="mt-2 text-sm leading-6 text-text-secondary">{t("empty")}</p>
          ) : (
            <ul className="mt-3 flex flex-col divide-y divide-border">
              {referrals.map((referral) => (
                <li key={referral.id} className="flex flex-col gap-2 py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-navy">{referral.firstName || t("aFamily")}</span>
                      <span className="block text-xs text-text-muted">{day.format(new Date(referral.signedUpAt))}</span>
                    </span>
                    <Badge variant={referral.status === "QUALIFIED" ? "mint" : "outline"} className="shrink-0">{t(`statuses.${referral.status}`)}</Badge>
                  </div>
                  {referral.reward && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-mint-50 px-3 py-2 text-sm">
                      <span className="text-navy">
                        {t("rewardCode")} <span className="font-mono font-bold">{referral.reward.code}</span>
                      </span>
                      {referral.reward.used ? (
                        <span className="text-xs font-semibold text-text-muted">{t("used")}</span>
                      ) : referral.reward.expired ? (
                        <span className="text-xs font-semibold text-text-muted">{t("expired")}</span>
                      ) : (
                        <Button size="sm" variant="ghost" onClick={() => applyCode(referral.reward!.code)}>{t("useCode")}</Button>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
