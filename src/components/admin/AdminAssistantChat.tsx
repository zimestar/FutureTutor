"use client";

import { Fragment, useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, ArrowUp, BadgeDollarSign, CalendarDays, Check, ExternalLink, GraduationCap, HeartHandshake, Info, Lightbulb, Loader2, Mic, MicOff, RotateCcw, ShieldCheck, Sparkles, Sun, TriangleAlert } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * ADMIN-AI1 — Claude in the admin dashboard. Text or voice (browser speech
 * recognition, no cost), answers streamed with the tools it used shown live.
 * The conversation lives in this tab only (sessionStorage). Nothing is sent
 * on its own (each question costs credits): the admin picks a suggestion or
 * types a question.
 */

type ToolStep = { name: string; status: "running" | "done" | "error" };
type ActionStatus = "PENDING" | "EXECUTING" | "EXECUTED" | "CANCELLED" | "FAILED" | "EXPIRED";
type ActionCard = {
  id: string;
  kind: string;
  title: string;
  lines: Array<{ label: string; value: string }>;
  email?: { to: string; subject: string; body: string };
  warning?: string;
  status: ActionStatus;
  message?: string;
};
type Turn = { role: "user" | "assistant"; text: string; steps?: ToolStep[]; actions?: ActionCard[]; error?: string };

/** What the model sees of a turn: its text plus the outcome of each card. */
function historyText(turn: Turn): string {
  const outcomes = (turn.actions ?? []).map((a) => `[Action « ${a.title} » (${a.id}) : ${a.status}${a.message ? ` — ${a.message}` : ""}]`);
  return [turn.text, ...outcomes].filter(Boolean).join("\n\n");
}

const MAX_CHARS = 4000;
const STORE_KEY = "ft-admin-assistant-conversation";

function readStore<T>(storage: () => Storage, key: string, fallback: T): T {
  try {
    const raw = storage().getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function writeStore(storage: () => Storage, key: string, value: unknown) {
  try {
    storage().setItem(key, JSON.stringify(value));
  } catch {
    /* private mode or blocked storage: the chat still works */
  }
}

/** Inline: **bold** (highlighted), and /{locale}/admin… paths as small link chips. */
function renderInline(text: string, locale: string, keyPrefix: string): ReactNode[] {
  const linkPattern = new RegExp(`(/${locale}/(?:admin|tutors)[A-Za-z0-9/_-]*)`, "g");
  return text.split(linkPattern).map((part, index) => {
    if (index % 2 === 1) {
      const href = part.replace(new RegExp(`^/${locale}`), "") || "/";
      return (
        <Link
          key={`${keyPrefix}-l${index}`}
          href={href}
          className="mx-0.5 inline-flex items-center gap-1 rounded-md bg-blue-50 px-1.5 py-0.5 align-baseline text-[13px] font-semibold text-blue ring-1 ring-blue/15 hover:bg-blue-100"
        >
          <ExternalLink className="size-3" aria-hidden="true" />
          {href.replace(/^\/admin\/?/, "") || "admin"}
        </Link>
      );
    }
    return part.split(/(\*\*[^*]+\*\*)/g).map((chunk, cIndex) =>
      chunk.startsWith("**") && chunk.endsWith("**") && chunk.length > 4 ? (
        <strong key={`${keyPrefix}-${index}-${cIndex}`} className="rounded bg-sun-50 px-1 font-bold text-navy">
          {chunk.slice(2, -2)}
        </strong>
      ) : (
        <Fragment key={`${keyPrefix}-${index}-${cIndex}`}>{chunk}</Fragment>
      )
    );
  });
}

const NEXT_STEP = /^(prochaine étape|prochaines étapes|next step|next steps|à faire|to do)\s*:/i;
const DOT_COLORS = ["bg-blue", "bg-mint", "bg-coral", "bg-lilac", "bg-sun"];

/**
 * Light Markdown, laid out for quick reading: the opening sentence as a
 * summary card, ### titles, "- " and "1." lists, | tables |, "> " notes, and
 * a highlighted "Next step" line. Bold and admin links inline.
 */
function renderAnswer(text: string, locale: string): ReactNode[] {
  const out: ReactNode[] = [];
  const blocks = text.replace(/\r/g, "").split(/\n{2,}/);
  let firstParagraph = true;
  blocks.forEach((block, bIndex) => {
    const lines = block.split("\n").filter((line) => line.trim());
    if (!lines.length) return;
    const key = `b${bIndex}`;

    // ### Title (possibly followed by content in the same block)
    if (/^#{1,6}\s+/.test(lines[0])) {
      out.push(
        <h4 key={`${key}h`} className="flex items-center gap-2 pt-1 text-[15px] font-extrabold text-navy">
          <span className="h-4 w-1 rounded-full bg-gradient-to-b from-blue to-mint" aria-hidden="true" />
          {renderInline(lines[0].replace(/^#{1,6}\s+/, "").replace(/\*\*/g, ""), locale, `${key}h`)}
        </h4>
      );
      lines.shift();
      if (!lines.length) return;
    }

    const isTable = lines.length >= 2 && lines.every((line) => line.trim().startsWith("|"));
    if (isTable) {
      const rows = lines
        .filter((line) => !/^\|\s*:?-{2,}/.test(line.trim()))
        .map((line) => line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()));
      const [head, ...body] = rows;
      out.push(
        <div key={key} className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-xs uppercase tracking-wide text-white/85">
              <tr>{head.map((cell, i) => <th key={i} className="px-3 py-2.5 font-semibold">{renderInline(cell.replace(/\*\*/g, ""), locale, `${key}h${i}`)}</th>)}</tr>
            </thead>
            <tbody>
              {body.map((row, r) => (
                <tr key={r} className={r % 2 ? "bg-off-white/70" : "bg-white"}>
                  {row.map((cell, i) => <td key={i} className={cn("px-3 py-2 align-top", i === 0 && "font-semibold text-navy")}>{renderInline(cell, locale, `${key}r${r}c${i}`)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      return;
    }

    if (lines.every((line) => line.trim().startsWith(">"))) {
      out.push(
        <div key={key} className="flex gap-3 rounded-2xl bg-lilac-50 px-4 py-3 text-[14px] text-navy ring-1 ring-lilac/20">
          <Info className="mt-0.5 size-4 shrink-0 text-[#6d5bd0]" aria-hidden="true" />
          <p className="whitespace-pre-wrap">{renderInline(lines.map((l) => l.replace(/^\s*>\s?/, "")).join("\n"), locale, key)}</p>
        </div>
      );
      return;
    }

    const bullet = /^\s*[-•*]\s+/;
    const numbered = /^\s*\d+[.)]\s+/;
    if (lines.every((line) => bullet.test(line) || numbered.test(line))) {
      const ordered = lines.every((line) => numbered.test(line));
      out.push(
        <ul key={key} className="flex flex-col gap-2">
          {lines.map((line, i) => (
            <li key={i} className="flex items-start gap-3 rounded-xl bg-white px-3 py-2 ring-1 ring-neutral-200/70">
              {ordered ? (
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blue text-xs font-bold text-white">{i + 1}</span>
              ) : (
                <span className={cn("mt-2 size-2 shrink-0 rounded-full", DOT_COLORS[i % DOT_COLORS.length])} aria-hidden="true" />
              )}
              <span className="min-w-0">{renderInline(line.replace(ordered ? numbered : bullet, ""), locale, `${key}i${i}`)}</span>
            </li>
          ))}
        </ul>
      );
      return;
    }

    const paragraph = lines.join("\n");
    if (NEXT_STEP.test(paragraph.replace(/\*\*/g, "").trim())) {
      out.push(
        <div key={key} className="flex gap-3 rounded-2xl bg-mint-50 px-4 py-3 text-[14px] text-navy ring-1 ring-mint/30">
          <ArrowRight className="mt-0.5 size-4 shrink-0 text-[#047857]" aria-hidden="true" />
          <p className="whitespace-pre-wrap">{renderInline(paragraph, locale, key)}</p>
        </div>
      );
      return;
    }

    if (firstParagraph) {
      firstParagraph = false;
      out.push(
        <div key={key} className="flex gap-3 rounded-2xl bg-gradient-to-r from-blue-50 to-sky-50 px-4 py-3 text-[15px] font-medium text-navy ring-1 ring-blue/10">
          <Lightbulb className="mt-0.5 size-[18px] shrink-0 text-blue" aria-hidden="true" />
          <p className="whitespace-pre-wrap">{renderInline(paragraph, locale, key)}</p>
        </div>
      );
      return;
    }

    out.push(
      <p key={key} className="whitespace-pre-wrap">
        {renderInline(paragraph, locale, key)}
      </p>
    );
  });
  return out;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
}

export function AdminAssistantChat({ locale, adminFirstName }: { locale: "fr" | "en"; adminFirstName: string }) {
  const t = useTranslations("admin.assistant");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognition = useRef<SpeechRecognitionLike | null>(null);
  const baseDraft = useRef("");
  const bottom = useRef<HTMLDivElement | null>(null);
  const abort = useRef<AbortController | null>(null);
  const started = useRef(false);

  const ask = useCallback(
    async (message: string, previous: Turn[]) => {
      const text = message.trim().slice(0, MAX_CHARS);
      if (!text) return;
      const history = previous.filter((turn) => (turn.text || turn.actions?.length) && !turn.error).map((turn) => ({ role: turn.role, text: historyText(turn).slice(0, 12000) }));
      let current: Turn[] = [...previous, { role: "user", text }, { role: "assistant", text: "", steps: [] }];
      setTurns(current);
      setBusy(true);
      const update = (fn: (turn: Turn) => Turn) => {
        current = [...current.slice(0, -1), fn(current[current.length - 1])];
        setTurns(current);
      };
      const controller = new AbortController();
      abort.current = controller;
      try {
        const response = await fetch("/api/admin/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ locale, message: text, history }),
          signal: controller.signal,
        });
        if (!response.ok || !response.body) {
          const code = (await response.json().catch(() => ({ error: "FAILED" }))).error ?? "FAILED";
          update((turn) => ({ ...turn, error: String(code) }));
          return;
        }
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            if (!line.trim()) continue;
            const event = JSON.parse(line) as { type: string; text?: string; name?: string; status?: ToolStep["status"]; code?: string; action?: ActionCard };
            if (event.type === "action" && event.action) {
              const card = event.action;
              update((turn) => ({ ...turn, actions: [...(turn.actions ?? []), card] }));
            }
            if (event.type === "text" && event.text) update((turn) => ({ ...turn, text: turn.text + event.text }));
            if (event.type === "tool" && event.name && event.status) {
              const step: ToolStep = { name: event.name, status: event.status };
              update((turn) => {
                const steps = [...(turn.steps ?? [])];
                const index = event.status === "running" ? -1 : steps.findLastIndex((s) => s.name === step.name && s.status === "running");
                if (index >= 0) steps[index] = step;
                else steps.push(step);
                // A new tool round after some text: separate the paragraphs.
                return { ...turn, steps, text: turn.text && !turn.text.endsWith("\n\n") && event.status === "running" ? `${turn.text}\n\n` : turn.text };
              });
            }
            if (event.type === "error") update((turn) => ({ ...turn, error: event.code ?? "FAILED" }));
          }
        }
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) update((turn) => ({ ...turn, error: "FAILED" }));
      } finally {
        abort.current = null;
        setBusy(false);
        writeStore(() => sessionStorage, STORE_KEY, current);
      }
    },
    [locale]
  );

  // Restore this tab's conversation. Never sends anything by itself.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const saved = readStore<Turn[]>(() => sessionStorage, STORE_KEY, []);
    const SpeechCtor = (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike; webkitSpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition
      ?? (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;
    queueMicrotask(() => {
      setSpeechSupported(Boolean(SpeechCtor));
      if (saved.length) setTurns(saved);
    });
  }, []);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns]);

  useEffect(() => () => abort.current?.abort(), []);

  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    if (busy || !draft.trim()) return;
    recognition.current?.stop();
    const text = draft;
    setDraft("");
    void ask(text, turns);
  };

  const toggleMic = () => {
    if (listening) {
      recognition.current?.stop();
      return;
    }
    const SpeechCtor = (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike; webkitSpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition
      ?? (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;
    if (!SpeechCtor) return;
    const rec = new SpeechCtor();
    rec.lang = locale === "fr" ? "fr-CA" : "en-CA";
    rec.continuous = true;
    rec.interimResults = true;
    baseDraft.current = draft ? `${draft.trimEnd()} ` : "";
    rec.onresult = (event) => {
      let finalText = "";
      let interim = "";
      for (let i = 0; i < event.results.length; i += 1) {
        const result = event.results[i];
        if (result.isFinal) finalText += result[0].transcript;
        else interim += result[0].transcript;
      }
      setDraft(`${baseDraft.current}${finalText}${interim}`.slice(0, MAX_CHARS));
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognition.current = rec;
    setListening(true);
    rec.start();
  };

  const decide = async (turnIndex: number, actionId: string, decision: "confirm" | "cancel") => {
    const patch = (fn: (card: ActionCard) => ActionCard) =>
      setTurns((all) => {
        const next = all.map((turn, i) => (i === turnIndex ? { ...turn, actions: turn.actions?.map((card) => (card.id === actionId ? fn(card) : card)) } : turn));
        writeStore(() => sessionStorage, STORE_KEY, next);
        return next;
      });
    patch((card) => ({ ...card, status: "EXECUTING" }));
    try {
      const response = await fetch(`/api/admin/assistant/actions/${actionId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ decision, locale }),
      });
      const result = (await response.json().catch(() => ({}))) as { status?: ActionStatus; message?: string; error?: string };
      patch((card) => ({ ...card, status: result.status ?? "FAILED", message: result.message ?? (result.error ? t(`errors.${t.has(`errors.${result.error}`) ? result.error : "FAILED"}`) : undefined) }));
    } catch {
      patch((card) => ({ ...card, status: "FAILED", message: t("errors.FAILED") }));
    }
  };

  const reset = () => {
    abort.current?.abort();
    setTurns([]);
    writeStore(() => sessionStorage, STORE_KEY, []);
  };

  const suggestions = [
    { key: "briefing", icon: Sun, tone: "from-sun-50 to-white text-[#b45309] ring-sun/30" },
    { key: "leads", icon: HeartHandshake, tone: "from-coral-50 to-white text-[#c2410c] ring-coral/25" },
    { key: "applications", icon: GraduationCap, tone: "from-blue-50 to-white text-blue ring-blue/20" },
    { key: "revenue", icon: BadgeDollarSign, tone: "from-mint-50 to-white text-[#047857] ring-mint/30" },
    { key: "sessions", icon: CalendarDays, tone: "from-sky-50 to-white text-[#0284c7] ring-sky/30" },
    { key: "admins", icon: ShieldCheck, tone: "from-lilac-50 to-white text-[#6d5bd0] ring-lilac/25" },
  ] as const;
  const toolLabel = (name: string) => (t.has(`tools.${name}`) ? t(`tools.${name}`) : name);

  return (
    <div className="flex min-h-[calc(100dvh-12rem)] flex-col overflow-clip rounded-3xl border border-neutral-200 bg-gradient-to-b from-off-white to-white shadow-sm">
      <div className="relative flex items-center justify-between gap-3 overflow-clip bg-gradient-to-r from-navy via-[#13284a] to-blue px-5 py-4 text-white">
        <span aria-hidden="true" className="absolute -right-10 -top-16 size-48 rounded-full bg-mint/25 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-blue to-mint text-white shadow-sm ring-2 ring-white/20">
            <Sparkles className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-extrabold tracking-tight">{t("title")}</p>
            <p className="text-xs text-white/70">{t("subtitle")}</p>
          </div>
        </div>
        {turns.length > 0 && (
          <button type="button" onClick={reset} className="relative inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/20">
            <RotateCcw className="size-4" aria-hidden="true" />
            {t("newConversation")}
          </button>
        )}
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6" aria-live="polite">
        {turns.length === 0 && (
          <div className="mx-auto max-w-3xl py-6">
            <div className="text-center">
              <p className="text-3xl font-extrabold tracking-tight text-navy">{t("greeting", { name: adminFirstName })}</p>
              <p className="mt-2 text-slate">{t("intro")}</p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {suggestions.map(({ key, icon: Icon, tone }) => (
                <button
                  key={key}
                  type="button"
                  disabled={busy}
                  onClick={() => void ask(t(`suggestions.${key}.prompt`), turns)}
                  className={cn("group flex flex-col items-start gap-3 rounded-2xl bg-gradient-to-br p-4 text-left ring-1 transition-all hover:-translate-y-0.5 hover:shadow-card disabled:opacity-50", tone)}
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-white shadow-sm">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-bold text-navy">{t(`suggestions.${key}.label`)}</span>
                    <span className="mt-0.5 block text-sm text-slate">{t(`suggestions.${key}.hint`)}</span>
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-6 text-center text-xs text-slate">{t("costNote")}</p>
          </div>
        )}
        {turns.map((turn, index) =>
          turn.role === "user" ? (
            <div key={index} className="flex justify-end">
              <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-gradient-to-br from-blue to-[#1d4ed8] px-4 py-2.5 text-[15px] text-white shadow-sm">{turn.text}</p>
            </div>
          ) : (
            <div key={index} className="flex max-w-[96%] gap-3">
              <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue to-mint text-white shadow-sm" aria-hidden="true">
                <Sparkles className="size-4" />
              </span>
              <div className="min-w-0 flex-1 space-y-3 rounded-2xl rounded-tl-md bg-white p-4 shadow-sm ring-1 ring-neutral-200/70">
              {turn.steps && turn.steps.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {turn.steps.map((step, i) => (
                    <span
                      key={i}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                        step.status === "running" && "bg-blue-50 text-blue",
                        step.status === "done" && "bg-mint-50 text-[#047857]",
                        step.status === "error" && "bg-coral-50 text-[#c2410c]"
                      )}
                    >
                      {step.status === "running" ? <Loader2 className="size-3.5 animate-spin" aria-hidden="true" /> : step.status === "done" ? <Check className="size-3.5" aria-hidden="true" /> : <TriangleAlert className="size-3.5" aria-hidden="true" />}
                      {toolLabel(step.name)}
                    </span>
                  ))}
                </div>
              )}
              {turn.text ? (
                <div className="space-y-3 text-[15px] leading-relaxed text-neutral-800">{renderAnswer(turn.text, locale)}</div>
              ) : (
                busy && index === turns.length - 1 && !turn.error && (
                  <p className="inline-flex items-center gap-2 text-sm text-slate">
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    {t("thinking")}
                  </p>
                )
              )}
              {turn.actions?.map((card) => (
                <div
                  key={card.id}
                  className={cn(
                    "rounded-2xl border p-4 shadow-sm",
                    card.status === "PENDING" && "border-blue/30 bg-blue-50/60",
                    card.status === "EXECUTING" && "border-blue/30 bg-blue-50/60",
                    card.status === "EXECUTED" && "border-mint/40 bg-mint-50",
                    (card.status === "CANCELLED" || card.status === "EXPIRED") && "border-neutral-200 bg-neutral-50 opacity-80",
                    card.status === "FAILED" && "border-coral/40 bg-coral-50"
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-[0.08em] text-blue">{t("action.proposed")}</p>
                    <span className="text-xs font-semibold text-slate">{t(`action.status.${card.status}`)}</span>
                  </div>
                  <p className="mt-1 text-base font-bold text-navy">{card.title}</p>
                  <dl className="mt-3 space-y-1.5 text-sm">
                    {card.lines.map((line, i) => (
                      <div key={i} className="grid grid-cols-[minmax(7rem,auto)_1fr] gap-3">
                        <dt className="text-slate">{line.label}</dt>
                        <dd className="whitespace-pre-wrap font-semibold text-navy">{line.value}</dd>
                      </div>
                    ))}
                  </dl>
                  {card.email && (
                    <div className="mt-3 rounded-xl border border-neutral-200 bg-white p-3 text-sm">
                      <p className="font-semibold text-navy">{card.email.subject}</p>
                      <p className="mt-2 whitespace-pre-wrap text-neutral-700">{card.email.body}</p>
                    </div>
                  )}
                  {card.warning && <p className="mt-3 rounded-lg bg-sun-50 px-3 py-2 text-sm text-[#8a5a00]">{card.warning}</p>}
                  {card.status === "PENDING" ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button type="button" onClick={() => void decide(index, card.id, "confirm")} className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue px-5 text-sm font-bold text-white hover:bg-blue-hover">
                        <Check className="size-4" aria-hidden="true" />
                        {t("action.confirm")}
                      </button>
                      <button type="button" onClick={() => void decide(index, card.id, "cancel")} className="inline-flex h-10 items-center rounded-xl border border-neutral-300 bg-white px-5 text-sm font-semibold text-navy hover:bg-off-white">
                        {t("action.cancel")}
                      </button>
                    </div>
                  ) : card.status === "EXECUTING" ? (
                    <p className="mt-3 inline-flex items-center gap-2 text-sm text-slate">
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      {t("action.running")}
                    </p>
                  ) : (
                    card.message && <p className="mt-3 text-sm font-semibold text-navy">{card.message}</p>
                  )}
                </div>
              ))}
              {turn.error && <p className="rounded-xl bg-coral-50 px-4 py-2.5 text-sm text-[#c2410c]">{t.has(`errors.${turn.error}`) ? t(`errors.${turn.error}`) : t("errors.FAILED")}</p>}
              </div>
            </div>
          )
        )}
        <div ref={bottom} />
      </div>

      <div className="border-t border-neutral-100 px-4 pb-4 pt-3">
        {!busy && turns.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestions.map(({ key, icon: Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => void ask(t(`suggestions.${key}.prompt`), turns)}
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:border-blue/40 hover:bg-blue-50"
              >
                <Icon className="size-3.5 text-blue" aria-hidden="true" />
                {t(`suggestions.${key}.label`)}
              </button>
            ))}
          </div>
        )}
        <form onSubmit={submit} className="flex items-end gap-2 rounded-2xl border border-neutral-200 bg-white p-2 focus-within:border-blue focus-within:ring-2 focus-within:ring-blue/15">
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value.slice(0, MAX_CHARS))}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) submit(event);
            }}
            rows={2}
            placeholder={listening ? t("listening") : t("placeholder")}
            aria-label={t("placeholder")}
            className="max-h-48 min-h-11 flex-1 resize-y border-0 bg-transparent px-2 py-1.5 text-[15px] text-navy outline-none placeholder:text-neutral-400"
          />
          {speechSupported && (
            <button
              type="button"
              onClick={toggleMic}
              aria-pressed={listening}
              aria-label={listening ? t("micStop") : t("micStart")}
              title={listening ? t("micStop") : t("micStart")}
              className={cn("grid size-11 shrink-0 place-items-center rounded-xl transition-colors", listening ? "animate-pulse bg-coral text-white" : "bg-off-white text-navy hover:bg-blue-50")}
            >
              {listening ? <MicOff className="size-5" aria-hidden="true" /> : <Mic className="size-5" aria-hidden="true" />}
            </button>
          )}
          <button
            type="submit"
            disabled={busy || !draft.trim()}
            aria-label={t("send")}
            className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue text-white transition-colors hover:bg-blue-hover disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busy ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <ArrowUp className="size-5" aria-hidden="true" />}
          </button>
        </form>
        <p className="mt-2 text-center text-[11px] text-slate">{t("footnote")}</p>
      </div>
    </div>
  );
}
