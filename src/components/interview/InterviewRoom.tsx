"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, Headphones, Mic, MicOff, Play, RotateCcw, Send, ShieldCheck, Square, Timer, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { startAiInterviewAction, submitAiInterviewAction } from "@/lib/actions/aiInterview";

/**
 * TUTOR-AUTO1 — the candidate's self-paced online interview.
 * intro (consent) → microphone test → for each question: the question is read
 * aloud, short preparation, spoken answer recorded (max duration), listen back,
 * one fresh take allowed, validate → submit. Answers already validated are kept
 * if the page is reloaded.
 */
export interface RoomQuestion {
  key: string;
  text: string;
}

type Phase = "intro" | "micTest" | "question" | "done" | "submitted";
type Step = "listening" | "prep" | "recording" | "review" | "uploading";

const PREFERRED_TYPES = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"];

function pickMimeType(): string {
  if (typeof MediaRecorder === "undefined") return "";
  return PREFERRED_TYPES.find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}

function formatClock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Live input level 0..1 from a media stream. */
function useLevel(stream: MediaStream | null) {
  const [level, setLevel] = useState(0);
  useEffect(() => {
    if (!stream) return;
    const AudioCtx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const context = new AudioCtx();
    const analyser = context.createAnalyser();
    analyser.fftSize = 512;
    context.createMediaStreamSource(stream).connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    let frame = 0;
    const tick = () => {
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (const v of data) sum += ((v - 128) / 128) ** 2;
      setLevel(Math.min(1, Math.sqrt(sum / data.length) * 4));
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(frame);
      void context.close();
    };
  }, [stream]);
  return level;
}

function LevelBars({ level, active }: { level: number; active: boolean }) {
  return (
    <div className="flex h-10 items-end justify-center gap-1" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => {
        const shape = 0.35 + 0.65 * Math.sin(((i + 1) / 15) * Math.PI);
        const h = active ? Math.max(0.12, Math.min(1, level * 1.6 * shape + 0.08)) : 0.12;
        return <span key={i} className={cn("w-1.5 rounded-full transition-[height] duration-75", active ? "bg-blue" : "bg-neutral-300")} style={{ height: `${h * 100}%` }} />;
      })}
    </div>
  );
}

export function InterviewRoom({
  locale,
  questions,
  prepSeconds,
  maxAnswerSeconds,
  minAnswerSeconds,
  retakes,
}: {
  locale: string;
  questions: RoomQuestion[];
  prepSeconds: number;
  maxAnswerSeconds: number;
  minAnswerSeconds: number;
  retakes: number;
}) {
  const t = useTranslations("tutorInterview");
  const [phase, setPhase] = useState<Phase>("intro");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const level = useLevel(stream);
  const [answered, setAnswered] = useState<string[]>([]);
  const [step, setStep] = useState<Step>("listening");
  const [clock, setClock] = useState(0);
  const [takeUrl, setTakeUrl] = useState<string | null>(null);
  const [takesUsed, setTakesUsed] = useState(0);
  const [testUrl, setTestUrl] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const takeBlob = useRef<Blob | null>(null);
  const takeSeconds = useRef(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const startedAt = useRef(0);

  const remaining = questions.filter((q) => !answered.includes(q.key));
  const current = remaining[0];
  const answeredCount = questions.length - remaining.length;

  const stopTimer = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  useEffect(() => () => {
    stopTimer();
    stream?.getTracks().forEach((track) => track.stop());
  }, [stream]);

  async function begin() {
    setError(null);
    const result = await startAiInterviewAction(locale);
    if (!result.ok) {
      setError(t("errors.start"));
      return;
    }
    setAnswered(result.answeredKeys);
    try {
      const media = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      setStream(media);
      setPhase("micTest");
    } catch {
      setError(t("errors.micDenied"));
    }
  }

  function record(onStop: (blob: Blob, seconds: number) => void, maxSeconds: number) {
    if (!stream) return;
    const mimeType = pickMimeType();
    const rec = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    chunks.current = [];
    rec.ondataavailable = (event) => event.data.size > 0 && chunks.current.push(event.data);
    rec.onstop = () => {
      stopTimer();
      const seconds = (Date.now() - startedAt.current) / 1000;
      onStop(new Blob(chunks.current, { type: rec.mimeType || "audio/webm" }), seconds);
    };
    recorder.current = rec;
    startedAt.current = Date.now();
    setClock(0);
    rec.start(250);
    timer.current = setInterval(() => {
      const elapsed = (Date.now() - startedAt.current) / 1000;
      setClock(elapsed);
      if (elapsed >= maxSeconds && rec.state === "recording") rec.stop();
    }, 200);
  }

  function runMicTest() {
    setTesting(true);
    setTestUrl(null);
    record((blob) => {
      setTesting(false);
      setTestUrl(URL.createObjectURL(blob));
    }, 4);
  }

  const voice = useRef<HTMLAudioElement | null>(null);
  const stopVoice = useCallback(() => {
    voice.current?.pause();
    voice.current = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  /** The browser's own voice: fallback when the recorded question can't play. */
  const speakWithBrowser = useCallback(
    (text: string, then: () => void) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        then();
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = locale === "fr" ? "fr-CA" : "en-CA";
      utterance.rate = 0.95;
      const browserVoice = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith(locale === "fr" ? "fr" : "en"));
      if (browserVoice) utterance.voice = browserVoice;
      utterance.onend = then;
      utterance.onerror = then;
      window.speechSynthesis.speak(utterance);
    },
    [locale]
  );

  /** Plays the question in the training capsules' voice (public/interview/questions). */
  const speak = useCallback(
    (question: RoomQuestion, then: () => void) => {
      stopVoice();
      const audio = new Audio(`/interview/questions/${question.key}-${locale === "fr" ? "fr" : "en"}.mp3`);
      voice.current = audio;
      let settled = false;
      const done = () => { if (!settled) { settled = true; then(); } };
      const fallback = () => { if (!settled && voice.current === audio) { voice.current = null; speakWithBrowser(question.text, done); } };
      audio.onended = done;
      audio.onerror = fallback;
      audio.play().catch(fallback);
    },
    [locale, speakWithBrowser, stopVoice]
  );

  // Each new question: read it aloud, then the preparation countdown.
  useEffect(() => {
    if (phase !== "question" || !current) return;
    let cancelled = false;
    speak(current, () => {
      if (cancelled) return;
      setStep("prep");
      startedAt.current = Date.now();
      setClock(prepSeconds);
      stopTimer();
      timer.current = setInterval(() => {
        const left = prepSeconds - (Date.now() - startedAt.current) / 1000;
        setClock(left);
        if (left <= 0) {
          stopTimer();
          startAnswer();
        }
      }, 200);
    });
    return () => {
      cancelled = true;
      stopTimer();
      stopVoice();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, current?.key]);

  /** Fresh state for the next question (the effect below then reads it aloud). */
  function resetQuestionState() {
    setStep("listening");
    setTakesUsed(0);
    setTakeUrl(null);
    takeBlob.current = null;
  }

  function startAnswer() {
    stopTimer();
    stopVoice();
    setStep("recording");
    record((blob, seconds) => {
      takeBlob.current = blob;
      takeSeconds.current = seconds;
      setTakeUrl(URL.createObjectURL(blob));
      setStep("review");
    }, maxAnswerSeconds);
  }

  function stopAnswer() {
    if (recorder.current?.state === "recording") recorder.current.stop();
  }

  function retake() {
    setTakesUsed((n) => n + 1);
    setTakeUrl(null);
    takeBlob.current = null;
    startAnswer();
  }

  async function validate() {
    if (!current || !takeBlob.current) return;
    if (takeSeconds.current < minAnswerSeconds) {
      setError(t("errors.tooShort", { seconds: minAnswerSeconds }));
      return;
    }
    setError(null);
    setStep("uploading");
    const form = new FormData();
    form.append("questionKey", current.key);
    form.append("durationSeconds", String(Math.round(takeSeconds.current)));
    form.append("audio", takeBlob.current, "answer");
    try {
      const response = await fetch("/api/tutor/interview/answer", { method: "POST", body: form });
      if (!response.ok) throw new Error(String(response.status));
      const next = [...answered, current.key];
      resetQuestionState();
      setAnswered(next);
      if (next.length === questions.length) setPhase("done");
    } catch {
      setStep("review");
      setError(t("errors.upload"));
    }
  }

  async function submit() {
    setSubmitting(true);
    setError(null);
    const result = await submitAiInterviewAction();
    setSubmitting(false);
    if (result.ok) {
      stream?.getTracks().forEach((track) => track.stop());
      setPhase("submitted");
    } else {
      setError(result.error === "incomplete" ? t("errors.incomplete") : t("errors.submit"));
    }
  }

  const card = "rounded-[28px] border border-neutral-200/80 bg-white p-6 shadow-(--shadow-card) sm:p-8";

  return (
    <div className="mx-auto max-w-2xl">
      {error && <p role="alert" className="mb-4 rounded-2xl border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-sm font-semibold text-[#b91c1c]">{error}</p>}

      {phase === "intro" && (
        <section className={card} aria-labelledby="interview-intro-title">
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-blue"><Mic className="size-6" aria-hidden="true" /></span>
          <h2 id="interview-intro-title" className="mt-4 text-2xl font-extrabold tracking-tight text-navy">{t("intro.title")}</h2>
          <p className="mt-2 text-[15px] leading-7 text-text-secondary">{t("intro.description", { count: questions.length })}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {([[Timer, "duration"], [Headphones, "quiet"], [RotateCcw, "retake"], [Volume2, "aloud"]] as const).map(([Icon, key]) => (
              <li key={key} className="flex items-start gap-3 rounded-2xl bg-off-white p-3.5 text-sm text-navy">
                <Icon className="mt-0.5 size-[18px] shrink-0 text-blue" aria-hidden="true" />
                <span>{t(`intro.tips.${key}`, { duration: `${Math.floor(maxAnswerSeconds / 60)} min${maxAnswerSeconds % 60 ? ` ${maxAnswerSeconds % 60}` : ""}`, retakes })}</span>
              </li>
            ))}
          </ul>
          <label className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-sm leading-6 text-navy">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 size-4 accent-blue" />
            <span><ShieldCheck className="mr-1 inline size-4 text-blue" aria-hidden="true" />{t("intro.consent")}</span>
          </label>
          <Button type="button" size="lg" className="mt-6 w-full" disabled={!consent} onClick={() => void begin()}>{t("intro.start")}</Button>
        </section>
      )}

      {phase === "micTest" && (
        <section className={card} aria-labelledby="mic-test-title">
          <h2 id="mic-test-title" className="text-2xl font-extrabold tracking-tight text-navy">{t("micTest.title")}</h2>
          <p className="mt-2 text-[15px] leading-7 text-text-secondary">{t("micTest.description")}</p>
          <div className="mt-6 rounded-3xl bg-off-white p-6 text-center">
            <LevelBars level={level} active />
            <p className="mt-3 text-sm font-semibold text-navy">{level > 0.08 ? t("micTest.hearing") : t("micTest.speak")}</p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button type="button" variant="outline" onClick={runMicTest} disabled={testing}>
              <Mic className="size-4" aria-hidden="true" /> {testing ? t("micTest.recording") : t("micTest.record")}
            </Button>
            {testUrl && <audio src={testUrl} controls className="h-10 max-w-full" />}
          </div>
          <Button type="button" size="lg" className="mt-6 w-full" disabled={!testUrl} onClick={() => { resetQuestionState(); setPhase(answeredCount === questions.length ? "done" : "question"); }}>
            {t("micTest.continue")}
          </Button>
        </section>
      )}

      {phase === "question" && current && (
        <section className={card} aria-labelledby="question-title" aria-live="polite">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-blue">{t("question.progress", { current: answeredCount + 1, total: questions.length })}</p>
            <div className="h-1.5 w-32 overflow-hidden rounded-full bg-neutral-100">
              <div className="h-full rounded-full bg-blue transition-[width] duration-500" style={{ width: `${(answeredCount / questions.length) * 100}%` }} />
            </div>
          </div>
          <h2 id="question-title" className="mt-4 text-xl font-bold leading-8 text-navy sm:text-[1.4rem]">{current.text}</h2>

          <div className="mt-6 rounded-3xl bg-off-white p-6 text-center">
            {step === "listening" && (
              <>
                <Volume2 className="mx-auto size-8 animate-pulse text-blue" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-navy">{t("question.listening")}</p>
                <button type="button" className="mt-2 text-sm font-semibold text-blue underline" onClick={() => { stopVoice(); startAnswer(); }}>{t("question.skipToAnswer")}</button>
              </>
            )}
            {step === "prep" && (
              <>
                <p className="text-4xl font-extrabold tabular-nums text-navy">{Math.ceil(Math.max(0, clock))}</p>
                <p className="mt-1 text-sm font-semibold text-text-secondary">{t("question.prep")}</p>
                <Button type="button" className="mt-4" onClick={startAnswer}><Mic className="size-4" aria-hidden="true" /> {t("question.answerNow")}</Button>
              </>
            )}
            {step === "recording" && (
              <>
                <p className="inline-flex items-center gap-2 text-sm font-bold text-[#b91c1c]"><span className="size-2.5 animate-pulse rounded-full bg-[#dc2626]" aria-hidden="true" /> {t("question.recording")}</p>
                <LevelBars level={level} active />
                <p className="mt-2 font-mono text-lg font-bold tabular-nums text-navy">{formatClock(clock)} <span className="text-text-muted">/ {formatClock(maxAnswerSeconds)}</span></p>
                <Button type="button" className="mt-4" onClick={stopAnswer}><Square className="size-4" aria-hidden="true" /> {t("question.stop")}</Button>
              </>
            )}
            {(step === "review" || step === "uploading") && takeUrl && (
              <>
                <p className="flex items-center justify-center gap-2 text-sm font-semibold text-navy"><Play className="size-4 text-blue" aria-hidden="true" /> {t("question.listenBack")}</p>
                <audio src={takeUrl} controls className="mx-auto mt-3 h-10 w-full max-w-sm" />
                <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
                  <Button type="button" variant="outline" disabled={takesUsed >= retakes || step === "uploading"} onClick={retake}>
                    <RotateCcw className="size-4" aria-hidden="true" /> {t("question.retake", { left: Math.max(0, retakes - takesUsed) })}
                  </Button>
                  <Button type="button" disabled={step === "uploading"} onClick={() => void validate()}>
                    {step === "uploading" ? t("question.saving") : t("question.validate")}
                  </Button>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {phase === "done" && (
        <section className={card} aria-labelledby="interview-done-title">
          <CheckCircle2 className="size-10 text-mint" aria-hidden="true" />
          <h2 id="interview-done-title" className="mt-3 text-2xl font-extrabold tracking-tight text-navy">{t("done.title")}</h2>
          <p className="mt-2 text-[15px] leading-7 text-text-secondary">{t("done.description")}</p>
          <Button type="button" size="lg" className="mt-6 w-full" disabled={submitting} onClick={() => void submit()}>
            <Send className="size-4" aria-hidden="true" /> {submitting ? t("done.submitting") : t("done.submit")}
          </Button>
        </section>
      )}

      {phase === "submitted" && (
        <section className={cn(card, "text-center")} aria-labelledby="interview-submitted-title">
          <CheckCircle2 className="mx-auto size-12 text-mint" aria-hidden="true" />
          <h2 id="interview-submitted-title" className="mt-3 text-2xl font-extrabold tracking-tight text-navy">{t("submitted.title")}</h2>
          <p className="mt-2 text-[15px] leading-7 text-text-secondary">{t("submitted.description")}</p>
          <Button href="/tutor/dashboard" size="lg" className="mt-6">{t("submitted.cta")}</Button>
        </section>
      )}

      {phase !== "intro" && phase !== "submitted" && !stream && (
        <p className="mt-4 flex items-center gap-2 text-sm text-text-muted"><MicOff className="size-4" aria-hidden="true" /> {t("errors.micDenied")}</p>
      )}
    </div>
  );
}
