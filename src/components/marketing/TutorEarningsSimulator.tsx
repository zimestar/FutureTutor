"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { BadgeCheck, Crown, Sprout, Star, TrendingUp, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Tier = "NEW" | "VERIFIED" | "SENIOR" | "ELITE";
const TIERS: Tier[] = ["NEW", "VERIFIED", "SENIOR", "ELITE"];
/** Average weeks in a month. */
const WEEKS_PER_MONTH = 52 / 12;

/** One color and icon per tier, reused by the tiers section of the page. */
export const TIER_STYLE: Record<Tier, { icon: LucideIcon; chip: string; active: string; text: string }> = {
  NEW: { icon: Sprout, chip: "bg-sky-50 text-[#0284c7]", active: "border-[#0284c7] bg-sky-50 ring-2 ring-[#0284c7]/25", text: "text-[#0284c7]" },
  VERIFIED: { icon: BadgeCheck, chip: "bg-mint-50 text-[#047857]", active: "border-[#047857] bg-mint-50 ring-2 ring-[#047857]/25", text: "text-[#047857]" },
  SENIOR: { icon: Star, chip: "bg-lilac-50 text-[#6d5bd0]", active: "border-[#6d5bd0] bg-lilac-50 ring-2 ring-[#6d5bd0]/25", text: "text-[#6d5bd0]" },
  ELITE: { icon: Crown, chip: "bg-sun-50 text-[#b45309]", active: "border-[#d97706] bg-sun-50 ring-2 ring-[#d97706]/30", text: "text-[#b45309]" },
};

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
  const perYear = perWeek * 52;
  const eliteHour = hourlyCents.ELITE?.[level] ?? perHour;
  const eliteMonth = eliteHour * hours * WEEKS_PER_MONTH;
  const progress = eliteMonth > 0 ? Math.min(100, Math.round((perMonth / eliteMonth) * 100)) : 100;
  const sliderFill = `${((hours - 1) / 24) * 100}%`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col gap-7 rounded-[28px] bg-white p-6 text-navy shadow-(--shadow-pop) md:p-8">
        <fieldset>
          <legend className="flex items-center gap-2 text-sm font-bold">
            <span className="grid size-6 place-items-center rounded-full bg-blue text-xs text-white">1</span>
            {t("levelLabel")}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {levels.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setLevel(value)}
                aria-pressed={level === value}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-semibold transition-all",
                  level === value ? "bg-gradient-to-r from-blue to-[#4f46e5] text-white shadow-md" : "bg-off-white text-navy ring-1 ring-neutral-200 hover:ring-blue/40"
                )}
              >
                {tLevels(value)}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor="sim-hours" className="flex items-center gap-2 text-sm font-bold">
              <span className="grid size-6 place-items-center rounded-full bg-blue text-xs text-white">2</span>
              {t("hoursLabel")}
            </label>
            <span className="rounded-xl bg-blue-50 px-3 py-1 text-2xl font-extrabold text-blue">{t("hoursValue", { count: hours })}</span>
          </div>
          <input
            id="sim-hours"
            type="range"
            min={1}
            max={25}
            step={1}
            value={hours}
            onChange={(event) => setHours(Number(event.target.value))}
            className="mt-4 h-2.5 w-full cursor-pointer appearance-none rounded-full accent-blue"
            style={{ background: `linear-gradient(90deg, #2563eb 0%, #10b981 ${sliderFill}, #e2e8f0 ${sliderFill})` }}
          />
          <div className="mt-1.5 flex justify-between text-xs font-semibold text-slate">
            <span>1 h</span>
            <span>25 h</span>
          </div>
        </div>

        <fieldset>
          <legend className="flex items-center gap-2 text-sm font-bold">
            <span className="grid size-6 place-items-center rounded-full bg-blue text-xs text-white">3</span>
            {t("tierLabel")}
          </legend>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {TIERS.map((value) => {
              const style = TIER_STYLE[value];
              const Icon = style.icon;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setTier(value)}
                  aria-pressed={tier === value}
                  className={cn("flex flex-col items-start gap-1.5 rounded-2xl border p-3 text-left transition-all", tier === value ? style.active : "border-neutral-200 bg-white hover:border-neutral-300")}
                >
                  <span className={cn("grid size-8 place-items-center rounded-lg", style.chip)}>
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold">{t(`tiers.${value}`)}</span>
                  <span className={cn("text-xs font-semibold", style.text)}>{money.format((hourlyCents[value]?.[level] ?? 0) / 100)} / h</span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-slate">{t("tierHelp")}</p>
        </fieldset>
      </div>

      <div className="relative flex flex-col overflow-clip rounded-[28px] bg-navy p-6 text-white shadow-(--shadow-pop) ring-1 ring-white/10 md:p-8">
        <span aria-hidden="true" className="absolute -right-20 -top-20 size-64 rounded-full bg-sun/25 blur-3xl" />
        <span aria-hidden="true" className="absolute -bottom-24 -left-16 size-64 rounded-full bg-mint/20 blur-3xl" />
        <div className="relative flex flex-1 flex-col">
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-white/65">{t("monthLabel")}</p>
          <p className="mt-2 bg-gradient-to-r from-sun-ink via-sun to-coral bg-clip-text text-6xl font-extrabold tracking-tight text-transparent md:text-7xl" aria-live="polite">
            {money.format(perMonth / 100)}
          </p>
          <p className="mt-1 text-sm text-white/70">{t("yearLabel", { amount: money.format(perYear / 100) })}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/10">
              <dt className="text-xs font-semibold uppercase tracking-wide text-white/60">{t("hourLabel")}</dt>
              <dd className="mt-1 text-2xl font-extrabold">{money.format(perHour / 100)}</dd>
            </div>
            <div className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/10">
              <dt className="text-xs font-semibold uppercase tracking-wide text-white/60">{t("weekLabel")}</dt>
              <dd className="mt-1 text-2xl font-extrabold">{money.format(perWeek / 100)}</dd>
            </div>
          </dl>

          {tier !== "ELITE" && eliteHour > perHour && (
            <div className="mt-6 rounded-2xl bg-white/8 p-4 ring-1 ring-white/10">
              <p className="flex items-start gap-2 text-sm text-white/90">
                <TrendingUp className="mt-0.5 size-4 shrink-0 text-sun-ink" aria-hidden="true" />
                {t("growth", { amount: money.format(eliteMonth / 100) })}
              </p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
                <div className="h-full rounded-full bg-gradient-to-r from-mint to-sun transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}
          <p className="mt-auto pt-6 text-xs leading-5 text-white/55">{t("disclaimer")}</p>
        </div>
      </div>
    </div>
  );
}
