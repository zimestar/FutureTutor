"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

type Tier = "NEW" | "VERIFIED" | "SENIOR" | "ELITE";
const TIERS: Tier[] = ["NEW", "VERIFIED", "SENIOR", "ELITE"];
/** Average weeks in a month. */
const WEEKS_PER_MONTH = 52 / 12;

/**
 * TUTOR-LANDING2 — "How much can you earn?". Same visual language as the
 * home page (white card with soft shadow, navy result panel, solid chips, no
 * gradients). Every amount comes from the live payout grid (props, read
 * server-side); the visitor only picks a level, hours per week and a tier.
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
  const perYear = perWeek * 52;
  const eliteHour = hourlyCents.ELITE?.[level] ?? perHour;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="flex flex-col gap-8 rounded-3xl bg-white p-6 shadow-(--shadow-card) sm:p-8">
        <fieldset>
          <legend className="font-bold text-navy">{t("levelLabel")}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {levels.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setLevel(value)}
                aria-pressed={level === value}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                  level === value ? "border-blue bg-blue text-white" : "border-border bg-white text-navy hover:border-blue/40"
                )}
              >
                {tLevels(value)}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor="sim-hours" className="font-bold text-navy">{t("hoursLabel")}</label>
            <span className="text-2xl font-bold text-blue">{t("hoursValue", { count: hours })}</span>
          </div>
          <input
            id="sim-hours"
            type="range"
            min={1}
            max={25}
            step={1}
            value={hours}
            onChange={(event) => setHours(Number(event.target.value))}
            className="mt-4 w-full cursor-pointer accent-blue"
          />
          <div className="mt-1 flex justify-between text-xs text-text-muted">
            <span>1 h</span>
            <span>25 h</span>
          </div>
        </div>

        <fieldset>
          <legend className="font-bold text-navy">{t("tierLabel")}</legend>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {TIERS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setTier(value)}
                aria-pressed={tier === value}
                className={cn(
                  "rounded-2xl border p-3 text-left transition-colors",
                  tier === value ? "border-blue bg-blue-50" : "border-border bg-white hover:border-blue/40"
                )}
              >
                <span className="block text-sm font-bold text-navy">{t(`tiers.${value}`)}</span>
                <span className="mt-0.5 block text-sm text-text-secondary">{money.format((hourlyCents[value]?.[level] ?? 0) / 100)} / h</span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm leading-6 text-text-secondary">{t("tierHelp")}</p>
        </fieldset>
      </div>

      <div className="flex flex-col rounded-3xl bg-navy p-6 text-white sm:p-8">
        <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white/65">{t("monthLabel")}</p>
        <p className="mt-3 text-6xl font-bold tracking-tight" aria-live="polite">{money.format(perMonth / 100)}</p>
        <p className="mt-2 text-white/70">{t("yearLabel", { amount: money.format(perYear / 100) })}</p>
        <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/15 pt-6">
          <div>
            <dt className="text-sm text-white/65">{t("hourLabel")}</dt>
            <dd className="mt-1 text-2xl font-bold">{money.format(perHour / 100)}</dd>
          </div>
          <div>
            <dt className="text-sm text-white/65">{t("weekLabel")}</dt>
            <dd className="mt-1 text-2xl font-bold">{money.format(perWeek / 100)}</dd>
          </div>
        </dl>
        {tier !== "ELITE" && eliteHour > perHour && (
          <p className="mt-6 rounded-2xl bg-white/10 p-4 text-sm leading-6 text-white/85">
            {t("growth", { amount: money.format((eliteHour * hours * WEEKS_PER_MONTH) / 100) })}
          </p>
        )}
        <p className="mt-auto pt-6 text-xs leading-5 text-white/55">{t("disclaimer")}</p>
      </div>
    </div>
  );
}
