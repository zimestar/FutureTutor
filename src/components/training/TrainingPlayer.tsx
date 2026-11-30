"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Pause, Play, RotateCcw, Trophy, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { pick, type TrainingModuleContent } from "@/content/training";
import { completeTrainingModuleAction, type CompleteModuleResult } from "@/lib/actions/tutorTraining";
import { Interaction } from "./Interactions";
import { TrainingIcon, ACCENTS } from "./TrainingIcon";
import { choiceOrder } from "@/lib/displayOrder";

/**
 * TUTOR-TRAINING2 — one module, step by step: capsule → interactive pages →
 * scenarios (immediate feedback) → knowledge check (scored on the server).
 * "Next" unlocks once a page has been explored, so every module is really
 * worked through, not just scrolled.
 */
type Step = { kind: "capsule" } | { kind: "page"; index: number } | { kind: "scenario"; index: number } | { kind: "check" };

export function TrainingPlayer({ module, locale, videoSrc, alreadyComplete }: { module: TrainingModuleContent; locale: string; videoSrc: string | null; alreadyComplete: boolean }) {
  const t = useTranslations("tutorTraining.player");
  const a = ACCENTS[module.accent];
  const steps = useMemo<Step[]>(
    () => [
      { kind: "capsule" },
      ...module.pages.map((_, index) => ({ kind: "page" as const, index })),
      ...module.scenarios.map((_, index) => ({ kind: "scenario" as const, index })),
      { kind: "check" },
    ],
    [module]
  );
  const [position, setPosition] = useState(0);
  const [explored, setExplored] = useState<Set<number>>(new Set());
  const step = steps[position];
  const markExplored = useCallback(() => setExplored((prev) => (prev.has(position) ? prev : new Set(prev).add(position))), [position]);
  const canContinue = alreadyComplete || explored.has(position);

  const go = (delta: number) => {
    setPosition((p) => Math.min(steps.length - 1, Math.max(0, p + delta)));
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress */}
      <div className="flex items-center gap-3">
        <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white", a.solid)}>{module.number}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-navy">{pick(module.title, locale)}</p>
          <div className="mt-1.5 flex gap-1" aria-hidden="true">
            {steps.map((_, i) => (
              <span key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-300", i < position || explored.has(i) ? a.solid : i === position ? `${a.solid} opacity-40` : "bg-neutral-200")} />
            ))}
          </div>
        </div>
        <span className="shrink-0 text-xs font-semibold tabular-nums text-text-muted">{t("stepOf", { current: position + 1, total: steps.length })}</span>
      </div>

      <div key={position} className="app-fade-in mt-6">
        {step.kind === "capsule" && <Capsule module={module} locale={locale} videoSrc={videoSrc} onDone={markExplored} />}
        {step.kind === "page" && (() => {
          const page = module.pages[step.index];
          return (
            <section aria-labelledby="training-page-title">
              <p className={cn("text-xs font-extrabold uppercase tracking-[0.14em]", a.text)}>{t("pageOf", { current: step.index + 1, total: module.pages.length })}</p>
              <h2 id="training-page-title" className="mt-1.5 text-[1.6rem] font-extrabold leading-tight tracking-tight text-navy sm:text-3xl">{pick(page.title, locale)}</h2>
              {page.intro && <p className="mt-2 text-[15px] leading-7 text-text-secondary">{pick(page.intro, locale)}</p>}
              {page.instruction && <p className="mt-2 text-sm font-semibold text-text-muted">{pick(page.instruction, locale)}</p>}
              <div className="mt-5"><Interaction interaction={page.interaction} locale={locale} accent={module.accent} onExplored={markExplored} /></div>
              {page.refs && <p className="mt-4 text-xs text-text-muted">{t("refs", { refs: page.refs })}</p>}
            </section>
          );
        })()}
        {step.kind === "scenario" && <Scenario module={module} index={step.index} locale={locale} onAnswered={markExplored} />}
        {step.kind === "check" && <KnowledgeCheck module={module} locale={locale} />}
      </div>

      {step.kind !== "check" && (
        <div className="sticky bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-20 mt-8 flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white/90 p-2.5 shadow-[0_12px_32px_-16px_rgba(13,27,42,0.3)] backdrop-blur-xl lg:bottom-4">
          <Button type="button" variant="ghost" size="sm" disabled={position === 0} onClick={() => go(-1)}><ArrowLeft className="size-4" aria-hidden="true" /> {t("previous")}</Button>
          {!canContinue && <span className="hidden text-xs font-semibold text-text-muted sm:block">{step.kind === "capsule" ? t("hintCapsule") : step.kind === "scenario" ? t("hintScenario") : t("hintExplore")}</span>}
          <Button type="button" size="sm" disabled={!canContinue} onClick={() => go(1)}>{position === steps.length - 2 ? t("toCheck") : t("next")} <ArrowRight className="size-4" aria-hidden="true" /></Button>
        </div>
      )}
    </div>
  );
}

/** The opening capsule: the produced video when available, otherwise an animated storyboard of the same script. */
function Capsule({ module, locale, videoSrc, onDone }: { module: TrainingModuleContent; locale: string; videoSrc: string | null; onDone: () => void }) {
  const t = useTranslations("tutorTraining.player");
  const a = ACCENTS[module.accent];
  const scenes = module.capsule.scenes;
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (videoSrc || !playing) return;
    const words = pick(scenes[scene].line, locale).split(/\s+/).length;
    const timer = setTimeout(() => {
      if (scene < scenes.length - 1) setScene(scene + 1);
      else {
        setPlaying(false);
        onDone();
      }
    }, Math.max(3500, words * 330));
    return () => clearTimeout(timer);
  }, [scene, playing, scenes, locale, videoSrc, onDone]);

  if (videoSrc) {
    return (
      <section aria-label={t("capsule")}>
        <video src={videoSrc} controls playsInline className="aspect-video w-full rounded-3xl bg-navy shadow-(--shadow-pop)" onEnded={onDone} onTimeUpdate={(e) => { const v = e.currentTarget; if (v.duration && v.currentTime / v.duration > 0.85) onDone(); }} />
      </section>
    );
  }

  const current = scenes[scene];
  return (
    <section aria-label={t("capsule")} className={cn("relative overflow-hidden rounded-[28px] bg-gradient-to-br p-6 text-white shadow-(--shadow-pop) sm:p-10", a.grad)}>
      <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-white/10 blur-2xl" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 size-56 rounded-full bg-white/10 blur-2xl" />
      <p className="relative text-xs font-extrabold uppercase tracking-[0.16em] text-white/75">{t("capsuleLabel", { number: module.number })}</p>
      <div key={scene} className="relative mt-6 flex min-h-[15rem] flex-col items-start gap-5 sm:min-h-[13rem] sm:flex-row sm:items-center sm:gap-8">
        <span className="capsule-pop flex size-20 shrink-0 items-center justify-center rounded-[26px] bg-white/15 ring-1 ring-white/30 backdrop-blur sm:size-24">
          <TrainingIcon name={current.icon} className="size-10 sm:size-12" />
        </span>
        <p className="capsule-rise text-[1.35rem] font-bold leading-snug sm:text-2xl">{pick(current.line, locale)}</p>
      </div>
      <div className="relative mt-6 flex items-center gap-3">
        <button type="button" onClick={() => { if (!playing && scene === scenes.length - 1) setScene(0); setPlaying((p) => !p); }} className="app-press flex size-10 items-center justify-center rounded-full bg-white text-navy" aria-label={playing ? t("pause") : t("play")}>
          {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        </button>
        <div className="flex flex-1 gap-1.5">
          {scenes.map((_, i) => (
            <button key={i} type="button" onClick={() => setScene(i)} aria-label={t("scene", { n: i + 1 })} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25">
              <span className={cn("block h-full rounded-full bg-white transition-[width] duration-300", i < scene ? "w-full" : i === scene ? "w-1/2" : "w-0")} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => { setPlaying(false); onDone(); setScene(scenes.length - 1); }} className="text-xs font-bold text-white/85 underline">{t("skip")}</button>
      </div>
    </section>
  );
}

function Scenario({ module, index, locale, onAnswered }: { module: TrainingModuleContent; index: number; locale: string; onAnswered: () => void }) {
  const t = useTranslations("tutorTraining.player");
  const scenario = module.scenarios[index];
  const [chosen, setChosen] = useState<number | null>(null);
  const a = ACCENTS[module.accent];
  const order = useMemo(() => choiceOrder(scenario.choices.map((c) => c.correct), index + module.number * 5 + 7, module.slug + ":" + index), [scenario, index, module.number, module.slug]);
  return (
    <section aria-labelledby="scenario-title">
      <p className={cn("text-xs font-extrabold uppercase tracking-[0.14em]", a.text)}>{t("scenarioOf", { current: index + 1, total: module.scenarios.length })}</p>
      <h2 id="scenario-title" className="mt-2 rounded-3xl bg-white p-5 text-xl font-bold leading-snug text-navy shadow-(--shadow-card) sm:p-6">{pick(scenario.situation, locale)}</h2>
      <p className="mt-4 text-sm font-semibold text-text-muted">{t("whatDoYouDo")}</p>
      <ul className="mt-3 space-y-2.5">
        {order.map((i) => {
          const choice = scenario.choices[i];
          const picked = chosen === i;
          const reveal = chosen !== null && (picked || choice.correct);
          return (
            <li key={i}>
              <button
                type="button"
                disabled={chosen !== null && chosen !== i && !choice.correct}
                onClick={() => { if (chosen === null) { setChosen(i); if (choice.correct) onAnswered(); } else if (!scenario.choices[chosen].correct) { setChosen(i); if (choice.correct) onAnswered(); } }}
                className={cn("app-press w-full rounded-2xl border p-4 text-left transition-colors", !reveal ? "border-neutral-200 bg-white hover:border-neutral-300" : choice.correct ? "border-mint/50 bg-mint-50" : "border-coral/50 bg-coral-50")}
              >
                <span className="flex items-start gap-3">
                  <span className={cn("mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full", !reveal ? "border border-neutral-300" : choice.correct ? "bg-mint text-white" : "bg-coral text-white")}>
                    {reveal && (choice.correct ? <Check className="size-3.5" aria-hidden="true" /> : <X className="size-3.5" aria-hidden="true" />)}
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-navy">{pick(choice.text, locale)}</span>
                    {reveal && choice.feedback && <span className="app-fade-in mt-1.5 block text-sm leading-6 text-text-secondary">{pick(choice.feedback, locale)}</span>}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {chosen !== null && !scenario.choices[chosen].correct && <p className="mt-3 text-sm font-semibold text-[#c2410c]">{t("tryAnother")}</p>}
    </section>
  );
}

function KnowledgeCheck({ module, locale }: { module: TrainingModuleContent; locale: string }) {
  const t = useTranslations("tutorTraining.player");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<CompleteModuleResult | null>(null);
  const [sending, setSending] = useState(false);
  const allAnswered = module.check.every((q) => answers[q.id] !== undefined);
  const a = ACCENTS[module.accent];

  async function submit() {
    setSending(true);
    const res = await completeTrainingModuleAction(module.slug, answers);
    setSending(false);
    setResult(res);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (result?.ok && result.passed) {
    return (
      <section className="rounded-[28px] border border-mint/30 bg-gradient-to-br from-mint-50 to-white p-8 text-center shadow-(--shadow-card)">
        <span className="capsule-pop mx-auto flex size-16 items-center justify-center rounded-3xl bg-mint text-white"><Trophy className="size-8" aria-hidden="true" /></span>
        <h2 className="mt-4 text-2xl font-extrabold text-navy">{t("passedTitle")}</h2>
        <p className="mt-2 text-[15px] text-text-secondary">{t("score", { correct: result.correct, total: result.total })}</p>
        <p className="mt-1 text-[15px] text-text-secondary">{result.allDone ? t("allDone") : t("nextUnlocked")}</p>
        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          {result.allDone ? <Button href="/tutor/exam" size="lg">{t("goExam")}</Button> : result.nextSlug ? <Button href={`/tutor/training/${result.nextSlug}`} size="lg">{t("nextModule")} <ArrowRight className="size-4" aria-hidden="true" /></Button> : null}
          <Button href="/tutor/training" variant="outline" size="lg">{t("backToModules")}</Button>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="check-title">
      <p className={cn("text-xs font-extrabold uppercase tracking-[0.14em]", a.text)}>{t("checkLabel")}</p>
      <h2 id="check-title" className="mt-1.5 text-[1.6rem] font-extrabold leading-tight text-navy">{t("checkTitle")}</h2>
      <p className="mt-2 text-[15px] text-text-secondary">{t("checkIntro", { percent: module.passPercent })}</p>
      {result?.ok && !result.passed && (
        <p className="mt-4 rounded-2xl border border-coral/30 bg-coral-50 p-4 text-sm font-semibold text-[#c2410c]">{t("failed", { correct: result.correct, total: result.total })}</p>
      )}
      {result && !result.ok && <p className="mt-4 rounded-2xl border border-coral/30 bg-coral-50 p-4 text-sm font-semibold text-[#c2410c]">{t(`errors.${result.error}`)}</p>}
      <ol className="mt-5 space-y-5">
        {module.check.map((q, qi) => (
          <li key={q.id} className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-(--shadow-card)">
            <p className="font-bold text-navy"><span className="text-text-muted">{qi + 1}. </span>{pick(q.question, locale)}</p>
            <div className="mt-3 space-y-2">
              {choiceOrder(q.choices.map((c) => c.correct), qi + module.number * 3, q.id).map((ci) => ({ ci, choice: q.choices[ci] })).map(({ ci, choice }) => (
                <label key={ci} className={cn("flex cursor-pointer items-start gap-3 rounded-2xl border p-3 transition-colors", answers[q.id] === ci ? `border-transparent ${a.soft} ring-2 ${a.ring}` : "border-neutral-200 hover:border-neutral-300")}>
                  <input type="radio" name={q.id} checked={answers[q.id] === ci} onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: ci }))} className="mt-1 size-4 accent-blue" />
                  <span className="text-[15px] font-medium text-navy">{pick(choice.text, locale)}</span>
                </label>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <Button type="button" size="lg" className="mt-6 w-full" disabled={!allAnswered || sending} onClick={() => void submit()}>
        {sending ? t("sending") : result?.ok && !result.passed ? <><RotateCcw className="size-4" aria-hidden="true" /> {t("retry")}</> : <><CheckCircle2 className="size-4" aria-hidden="true" /> {t("submitCheck")}</>}
      </Button>
    </section>
  );
}
