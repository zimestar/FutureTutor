"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

type Tier = "NEW" | "VERIFIED" | "SENIOR" | "ELITE";
const TIERS: Tier[] = ["NEW", "VERIFIED", "SENIOR", "ELITE"];
/** Average weeks in a month. */
const WEEKS_PER_MONTH = 52 / 12;

/**
 * TUTOR-LANDING2 — "How much can you earn?". Every amount comes from the
 * live payout grid (props, read server-side); the visitor only picks a level,
 * a number of hours per week and a tier.
 */
export function TutorEarningsSimulator({
  hourlyCents,
  levels,
}: {
  hourlyCents: Record<Tier, Partial<Record<string, number>>>;
  levels: string[];
}) {
  const t = useTranslations("tutorLanding.simulator");
  const tLevels = useTranslations("gradeLevels");
  const locale = useLocale();
  const [level, setLevel] = useState(levels.includes("highSchool") ? "highSchool" : levels[0]);
  const [hours, setHours] = useState(8);
  const [tier, setTier] = useState<Tier>("NEW");
  const money = useMemo(() => new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }), [locale]);

  const perHour = hourlyCents[tier]?.[level] ?? 0;
  const perWeek = perHour * hours;
  const perMonth = perWeek * WEEKS_PER_MONTH;
  const eliteHour = hourlyCents.ELITE?.[level] ?? perHour;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col gap-7 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm md:p-8">
        <fieldset>
          <legend className="text-sm font-bold text-navy">{t("levelLabel")}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {levels.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setLevel(value)}
                aria-pressed={level === value}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
                  level === value ? "border-blue bg-blue text-white" : "border-neutral-200 bg-white text-navy hover:border-blue/40"
                )}
              >
                {tLevels(value)}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor="sim-hours" className="text-sm font-bold text-navy">{t("hoursLabel")}</label>
            <span className="text-2xl font-extrabold text-blue">{t("hoursValue", { count: hours })}</span>
          </div>
          <input
            id="sim-hours"
            type="range"
            min={1}
            max={25}
            step={1}
            value={hours}
            onChange={(event) => setHours(Number(event.target.value))}
            className="mt-3 w-full accent-blue"
          />
          <div className="mt-1 flex justify-between text-xs text-slate">
            <span>1 h</span>
            <span>25 h</span>
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-bold text-navy">{t("tierLabel")}</legend>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {TIERS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setTier(value)}
                aria-pressed={tier === value}
                className={cn(
                  "rounded-2xl border px-3 py-2.5 text-left transition-colors",
                  tier === value ? "border-blue bg-blue-50" : "border-neutral-200 bg-white hover:border-blue/40"
                )}
              >
                <span className="block text-sm font-bold text-navy">{t(`tiers.${value}`)}</span>
                <span className="block text-xs text-slate">{money.format((hourlyCents[value]?.[level] ?? 0) / 100)} / h</span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate">{t("tierHelp")}</p>
        </fieldset>
      </div>

      <div className="relative overflow-clip rounded-3xl bg-gradient-to-br from-blue via-[#1d4ed8] to-navy p-6 text-white shadow-(--shadow-pop) md:p-8">
        <span aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-mint/25 blur-3xl" />
        <div className="relative">
          <p className="text-sm font-semibold text-white/75">{t("monthLabel")}</p>
          <p className="mt-1 text-5xl font-extrabold tracking-tight md:text-6xl" aria-live="polite">{money.format(perMonth / 100)}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-white/60">{t("hourLabel")}</dt>
              <dd className="mt-1 text-xl font-bold">{money.format(perHour / 100)}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-white/60">{t("weekLabel")}</dt>
              <dd className="mt-1 text-xl font-bold">{money.format(perWeek / 100)}</dd>
            </div>
          </dl>
          {tier !== "ELITE" && eliteHour > perHour && (
            <p className="mt-6 flex items-start gap-2 rounded-2xl bg-white/10 p-3 text-sm text-white/90">
              <TrendingUp className="mt-0.5 size-4 shrink-0 text-sun-ink" aria-hidden="true" />
              {t("growth", { amount: money.format((eliteHour * hours * WEEKS_PER_MONTH) / 100) })}
            </p>
          )}
          <p className="mt-5 text-xs leading-5 text-white/60">{t("disclaimer")}</p>
        </div>
      </div>
    </div>
  );
}
