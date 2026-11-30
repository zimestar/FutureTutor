"use client";

import { useEffect, useState } from "react";
import { Check, ChevronRight, RotateCw, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { pick, type TrainingInteraction } from "@/content/training";
import { TrainingIcon, ACCENTS } from "./TrainingIcon";
import { sortOrder } from "@/lib/displayOrder";

type Accent = keyof typeof ACCENTS;

/** TUTOR-TRAINING2 — the seven interaction types of a training page. Every one reports when it has been fully explored. */
export function Interaction({ interaction, locale, accent, onExplored }: { interaction: TrainingInteraction; locale: string; accent: Accent; onExplored: () => void }) {
  switch (interaction.type) {
    case "reveal":
      return <Reveal interaction={interaction} locale={locale} accent={accent} onExplored={onExplored} />;
    case "flip":
      return <Flip interaction={interaction} locale={locale} accent={accent} onExplored={onExplored} />;
    case "tabs":
      return <Tabs interaction={interaction} locale={locale} accent={accent} onExplored={onExplored} />;
    case "sort":
      return <Sort interaction={interaction} locale={locale} onExplored={onExplored} />;
    case "steps":
      return <Steps interaction={interaction} locale={locale} accent={accent} onExplored={onExplored} />;
    case "checklist":
      return <Checklist interaction={interaction} locale={locale} accent={accent} onExplored={onExplored} />;
    case "callout":
      return <Callout interaction={interaction} locale={locale} onExplored={onExplored} />;
  }
}

function useSeen(total: number, onExplored: () => void) {
  const [seen, setSeen] = useState<Set<number>>(new Set());
  // Reported from an effect, never from inside a state updater (React forbids
  // updating the parent while this component renders).
  useEffect(() => {
    if (seen.size >= total) onExplored();
  }, [seen, total, onExplored]);
  const mark = (i: number) => setSeen((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
  return { seen, mark };
}

function Reveal({ interaction, locale, accent, onExplored }: { interaction: Extract<TrainingInteraction, { type: "reveal" }>; locale: string; accent: Accent; onExplored: () => void }) {
  const { seen, mark } = useSeen(interaction.items.length, onExplored);
  const [open, setOpen] = useState<number | null>(null);
  const a = ACCENTS[accent];
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {interaction.items.map((item, i) => {
        const isOpen = open === i;
        return (
          <button
            key={i}
            type="button"
            onClick={() => { setOpen(isOpen ? null : i); mark(i); }}
            aria-expanded={isOpen}
            className={cn("app-press group rounded-2xl border bg-white p-4 text-left transition-all duration-300", isOpen ? `border-transparent shadow-(--shadow-card) ring-2 ${a.ring}` : "border-neutral-200 hover:border-neutral-300")}
          >
            <span className="flex items-center gap-3">
              <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors", isOpen || seen.has(i) ? `${a.solid} text-white` : `${a.soft} ${a.text}`)}>
                <TrainingIcon name={item.icon} className="size-5" />
              </span>
              <span className="flex-1 font-bold text-navy">{pick(item.title, locale)}</span>
              {seen.has(i) && !isOpen ? <Check className="size-4 text-mint" aria-hidden="true" /> : <ChevronRight className={cn("size-4 text-neutral-400 transition-transform", isOpen && "rotate-90")} aria-hidden="true" />}
            </span>
            <span className={cn("grid transition-[grid-template-rows,opacity] duration-300", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
              <span className="overflow-hidden"><span className="block pt-3 text-[15px] leading-7 text-text-secondary">{pick(item.body, locale)}</span></span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Flip({ interaction, locale, accent, onExplored }: { interaction: Extract<TrainingInteraction, { type: "flip" }>; locale: string; accent: Accent; onExplored: () => void }) {
  const t = useTranslations("tutorTraining.player");
  const { mark } = useSeen(interaction.cards.length, onExplored);
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const a = ACCENTS[accent];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {interaction.cards.map((card, i) => {
        const isFlipped = flipped.has(i);
        return (
          <button
            key={i}
            type="button"
            onClick={() => { setFlipped((prev) => { const n = new Set(prev); if (n.has(i)) n.delete(i); else n.add(i); return n; }); mark(i); }}
            className="app-press group h-48 text-left [perspective:1000px]"
            aria-pressed={isFlipped}
          >
            <span className={cn("relative block size-full rounded-3xl transition-transform duration-500 [transform-style:preserve-3d]", isFlipped && "[transform:rotateY(180deg)]")}>
              <span className={cn("absolute inset-0 flex flex-col justify-between rounded-3xl bg-gradient-to-br p-5 text-white shadow-(--shadow-card) [backface-visibility:hidden]", a.grad)}>
                <TrainingIcon name={card.icon} className="size-7 opacity-90" />
                <span>
                  <span className="block text-xl font-extrabold leading-tight">{pick(card.front, locale)}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-white/80"><RotateCw className="size-3.5" aria-hidden="true" /> {t("flip")}</span>
                </span>
              </span>
              <span className="absolute inset-0 flex items-center rounded-3xl border border-neutral-200 bg-white p-5 text-[15px] leading-7 text-navy shadow-(--shadow-card) [backface-visibility:hidden] [transform:rotateY(180deg)]">
                {pick(card.back, locale)}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Tabs({ interaction, locale, accent, onExplored }: { interaction: Extract<TrainingInteraction, { type: "tabs" }>; locale: string; accent: Accent; onExplored: () => void }) {
  const { seen, mark } = useSeen(interaction.tabs.length, onExplored);
  const [active, setActive] = useState(0);
  const a = ACCENTS[accent];
  // The first tab is visible from the start, so it counts as seen.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => mark(0), []);
  return (
    <div>
      <div role="tablist" className="app-scroll-row -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {interaction.tabs.map((tab, i) => (
          <button
            key={i}
            role="tab"
            type="button"
            aria-selected={active === i}
            onClick={() => { setActive(i); mark(i); }}
            className={cn("app-press shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-colors", active === i ? `${a.solid} text-white shadow-sm` : seen.has(i) ? `${a.soft} ${a.text}` : "bg-neutral-100 text-neutral-600")}
          >
            {pick(tab.label, locale)}
          </button>
        ))}
      </div>
      <div role="tabpanel" key={active} className="app-fade-in mt-4 rounded-3xl border border-neutral-200 bg-white p-5 text-[16px] leading-8 text-navy shadow-(--shadow-card) sm:p-6">
        {pick(interaction.tabs[active].body, locale)}
      </div>
    </div>
  );
}

function Sort({ interaction, locale, onExplored }: { interaction: Extract<TrainingInteraction, { type: "sort" }>; locale: string; onExplored: () => void }) {
  const t = useTranslations("tutorTraining.player");
  const [answers, setAnswers] = useState<Record<number, 0 | 1>>({});
  const choose = (i: number, bucket: 0 | 1) => {
    if (answers[i] !== undefined) return;
    const next = { ...answers, [i]: bucket };
    setAnswers(next);
    if (Object.keys(next).length === interaction.items.length) onExplored();
  };
  const score = interaction.items.filter((item, i) => answers[i] === item.bucket).length;
  const done = Object.keys(answers).length === interaction.items.length;
  return (
    <div>
      <ul className="space-y-2.5">
        {sortOrder(interaction.items.map((item) => item.bucket)).map((i) => {
          const item = interaction.items[i];
          const chosen = answers[i];
          const right = chosen !== undefined && chosen === item.bucket;
          return (
            <li key={i} className={cn("rounded-2xl border p-3.5 transition-colors sm:flex sm:items-center sm:gap-3", chosen === undefined ? "border-neutral-200 bg-white" : right ? "border-mint/40 bg-mint-50" : "border-coral/40 bg-coral-50")}>
              <p className="flex-1 font-semibold text-navy">{pick(item.text, locale)}</p>
              {chosen === undefined ? (
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:mt-0 sm:flex">
                  {interaction.buckets.map((bucket, b) => (
                    <button key={b} type="button" onClick={() => choose(i, b as 0 | 1)} className="app-press rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm font-bold text-navy hover:border-blue hover:text-blue">
                      {pick(bucket, locale)}
                    </button>
                  ))}
                </div>
              ) : (
                <p className={cn("mt-2 flex items-center gap-1.5 text-sm font-bold sm:mt-0", right ? "text-emerald-700" : "text-[#c2410c]")}>
                  {right ? <Check className="size-4" aria-hidden="true" /> : <X className="size-4" aria-hidden="true" />}
                  {pick(interaction.buckets[item.bucket], locale)}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      {done && <p className="app-fade-in mt-4 text-sm font-bold text-navy">{t("sortScore", { score, total: interaction.items.length })}</p>}
    </div>
  );
}

function Steps({ interaction, locale, accent, onExplored }: { interaction: Extract<TrainingInteraction, { type: "steps" }>; locale: string; accent: Accent; onExplored: () => void }) {
  const { seen, mark } = useSeen(interaction.steps.length, onExplored);
  const [active, setActive] = useState<number | null>(null);
  const a = ACCENTS[accent];
  return (
    <ol className="relative space-y-3 before:absolute before:bottom-6 before:left-[1.4rem] before:top-6 before:w-0.5 before:bg-neutral-200">
      {interaction.steps.map((step, i) => {
        const isOpen = active === i;
        return (
          <li key={i} className="relative">
            <button type="button" onClick={() => { setActive(isOpen ? null : i); mark(i); }} aria-expanded={isOpen} className="app-press flex w-full items-start gap-4 text-left">
              <span className={cn("relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ring-4 ring-white transition-colors", seen.has(i) ? `${a.solid} text-white` : "bg-neutral-100 text-neutral-500")}>{i + 1}</span>
              <span className={cn("flex-1 rounded-2xl border bg-white p-4 transition-shadow", isOpen ? "border-transparent shadow-(--shadow-card)" : "border-neutral-200")}>
                <span className="block font-bold text-navy">{pick(step.title, locale)}</span>
                <span className={cn("grid transition-[grid-template-rows,opacity] duration-300", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <span className="overflow-hidden"><span className="block pt-2 text-[15px] leading-7 text-text-secondary">{pick(step.body, locale)}</span></span>
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function Checklist({ interaction, locale, accent, onExplored }: { interaction: Extract<TrainingInteraction, { type: "checklist" }>; locale: string; accent: Accent; onExplored: () => void }) {
  const { seen, mark } = useSeen(interaction.items.length, onExplored);
  const a = ACCENTS[accent];
  return (
    <ul className="grid gap-2.5 sm:grid-cols-2">
      {interaction.items.map((item, i) => (
        <li key={i}>
          <button type="button" onClick={() => mark(i)} aria-pressed={seen.has(i)} className={cn("app-press flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition-colors", seen.has(i) ? "border-mint/40 bg-mint-50" : "border-neutral-200 bg-white")}>
            <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", seen.has(i) ? "bg-mint text-white" : `${a.soft} ${a.text}`)}>
              {seen.has(i) ? <Check className="size-5" aria-hidden="true" /> : <TrainingIcon name={item.icon} className="size-5" />}
            </span>
            <span className="font-semibold text-navy">{pick(item.text, locale)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Callout({ interaction, locale, onExplored }: { interaction: Extract<TrainingInteraction, { type: "callout" }>; locale: string; onExplored: () => void }) {
  const tones = {
    blue: "from-blue-50 to-white border-blue-100 text-blue",
    coral: "from-coral-50 to-white border-coral/20 text-[#c2410c]",
    mint: "from-mint-50 to-white border-mint/20 text-emerald-700",
    sun: "from-sun-50 to-white border-sun/30 text-amber-700",
  } as const;
  // A callout is read as soon as it is shown.
  useEffect(() => onExplored(), [onExplored]);
  return (
    <div className={cn("rounded-3xl border bg-gradient-to-br p-6 sm:p-8", tones[interaction.tone])}>
      <TrainingIcon name={interaction.icon} className="size-9" />
      <p className="mt-4 text-xl font-extrabold leading-snug text-navy">{pick(interaction.title, locale)}</p>
      <p className="mt-3 text-[16px] leading-8 text-navy/85">{pick(interaction.body, locale)}</p>
    </div>
  );
}
