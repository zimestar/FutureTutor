"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ArrowUp, GraduationCap, Mail, Search, Sparkles, X } from "lucide-react";
import { IkaAvatar } from "@/components/assistant/IkaAvatar";
import { Link, usePathname } from "@/i18n/navigation";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * WELCOME-CHAT1 — the Ika welcome bubble on public pages. After 8 seconds a
 * short greeting pops out of the bubble (once per visit); the panel offers
 * three starters, answers from FutureTutor's own copy, and hands over to the
 * team (bonjour@) with the visitor's email when it cannot help.
 */
type Intent = "find_tutor" | "become_tutor" | "learn_more";
type Msg = { role: "user" | "assistant"; text: string; handoff?: boolean };

const GREETING_DELAY_MS = 8000;
const GREETED_KEY = "ft_welcome_chat_greeted";
const MAX_CHARS = 600;
/** Pages that carry a private token or a test flow: no bubble there. */
const HIDDEN_PREFIXES = ["/family/invite", "/online-classroom/test"];
const PATH_SPLIT = /(\/(?:fr|en)\/[a-z0-9\-/]+)/;
const IS_PATH = /^\/(?:fr|en)\/[a-z0-9\-/]+$/;

function AnswerText({ text }: { text: string }) {
  const links: string[] = [];
  const lines = text.split("\n").map((line, i) => {
    const bare = line.trim();
    if (IS_PATH.test(bare)) {
      links.push(bare);
      return null;
    }
    const parts = line.split(PATH_SPLIT);
    return (
      <p key={i} className={cn(!line.trim() && "h-2")}>
        {parts.map((part, j) =>
          IS_PATH.test(part) ? (
            <a key={j} href={part} className="font-semibold text-blue underline underline-offset-2">{part.replace(/^\/(fr|en)/, "")}</a>
          ) : (
            part
          ),
        )}
      </p>
    );
  });
  return (
    <>
      <div className="space-y-1">{lines}</div>
      {links.length > 0 && <PageLinks paths={links} />}
    </>
  );
}

function PageLinks({ paths }: { paths: string[] }) {
  const t = useTranslations("welcomeChat.pages");
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {paths.map((path) => {
        const key = path.replace(/^\/(fr|en)\//, "").split("/")[0];
        const label = t.has(key) ? t(key) : path.replace(/^\/(fr|en)/, "");
        return (
          <a key={path} href={path} className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-blue">
            {label}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

export function WelcomeChat() {
  const t = useTranslations("welcomeChat");
  const locale = useLocale() === "en" ? "en" : "fr";
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [greeting, setGreeting] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [intent, setIntent] = useState<Intent | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactState, setContactState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [unavailable, setUnavailable] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // The 8-second greeting, once per browser session.
  useEffect(() => {
    if (typeof window === "undefined" || sessionStorage.getItem(GREETED_KEY)) return;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem(GREETED_KEY, "1");
      setGreeting(true);
    }, GREETING_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy, contactOpen, contactState]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function openPanel(trigger: "bubble" | "greeting") {
    setOpen(true);
    setGreeting(false);
    sessionStorage.setItem(GREETED_KEY, "1");
    trackEvent("welcome_chat_opened", { locale, trigger });
    window.setTimeout(() => inputRef.current?.focus(), 250);
  }

  async function ask(text: string, chosen: Intent | null = intent) {
    const question = text.trim().slice(0, MAX_CHARS);
    if (!question || busy) return;
    const next: Msg[] = [...messages, { role: "user", text: question }];
    setMessages(next);
    setInput("");
    setBusy(true);
    trackEvent("welcome_chat_message_sent", { locale, ...(chosen ? { user_intent: chosen } : {}) });
    try {
      const res = await fetch("/api/welcome-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, messages: next.map(({ role, text: body }) => ({ role, text: body })) }),
      });
      if (res.status === 503) {
        setUnavailable(true);
        setContactOpen(true);
        setMessages([...next, { role: "assistant", text: t("unavailable") }]);
      } else if (!res.ok) {
        const key = res.status === 429 ? "rateLimited" : res.status === 400 ? "tooLong" : "error";
        setMessages([...next, { role: "assistant", text: t(key), handoff: true }]);
      } else {
        const data = (await res.json()) as { text: string; handoff: boolean };
        setMessages([...next, { role: "assistant", text: data.text, handoff: data.handoff }]);
        if (data.handoff) setContactOpen(true);
      }
    } catch {
      setMessages([...next, { role: "assistant", text: t("error"), handoff: true }]);
    } finally {
      setBusy(false);
    }
  }

  function start(chosen: Intent) {
    setIntent(chosen);
    void ask(t(`starters.${chosen}.question`), chosen);
  }

  async function sendContact(form: HTMLFormElement) {
    const data = new FormData(form);
    setContactState("sending");
    try {
      const res = await fetch("/api/welcome-chat/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          name: String(data.get("name") ?? "") || null,
          email: String(data.get("email") ?? ""),
          message: String(data.get("message") ?? ""),
          intent,
          page: pathname,
          transcript: messages.map(({ role, text }) => ({ role, text })),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setContactState("sent");
      trackEvent("welcome_chat_contact_left", { locale, ...(intent ? { user_intent: intent } : {}) });
    } catch {
      setContactState("error");
    }
  }

  if (HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return null;

  const lastQuestion = [...messages].reverse().find((m) => m.role === "user")?.text ?? "";

  return (
    <div className="welcome-chat">
      {/* Greeting card, 8 s after arrival */}
      {greeting && !open && (
        <div className="fixed bottom-[calc(9.5rem+env(safe-area-inset-bottom))] right-4 z-50 w-[min(19rem,calc(100vw-2rem))] app-sheet-up lg:bottom-28 lg:right-6">
          <div className="relative rounded-2xl border border-lilac-100 bg-white p-4 shadow-[0_18px_50px_-18px_rgba(13,27,42,0.35)]">
            <button type="button" onClick={() => setGreeting(false)} className="absolute right-2 top-2 rounded-full p-1 text-slate hover:bg-neutral-100" aria-label={t("dismiss")}>
              <X className="size-4" aria-hidden="true" />
            </button>
            <p className="pr-6 text-sm font-bold text-navy">{t("greeting.title")}</p>
            <p className="mt-1 text-sm leading-5 text-text-secondary">{t("greeting.body")}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => { openPanel("greeting"); start("find_tutor"); }} className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue hover:bg-blue-100">
                {t("starters.find_tutor.label")}
              </button>
              <button type="button" onClick={() => { openPanel("greeting"); start("become_tutor"); }} className="rounded-full bg-sun-50 px-3 py-1.5 text-xs font-bold text-navy hover:bg-sun-100">
                {t("starters.become_tutor.label")}
              </button>
            </div>
            <span aria-hidden="true" className="absolute -bottom-2 right-8 size-4 rotate-45 border-b border-r border-lilac-100 bg-white" />
          </div>
        </div>
      )}

      {/* The bubble */}
      {!open && (
        <button
          type="button"
          onClick={() => openPanel("bubble")}
          className="group fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 z-50 flex size-14 items-center justify-center rounded-full bg-white shadow-[0_12px_32px_-10px_rgba(91,72,214,0.55)] ring-1 ring-lilac-100 transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(91,72,214,0.65)] lg:bottom-6 lg:right-6 lg:size-16"
          aria-label={t("open")}
        >
          <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-lilac/20 [animation-duration:2.8s]" />
          <IkaAvatar className="relative size-10 transition group-hover:scale-105 lg:size-11" />
          {greeting && <span aria-hidden="true" className="absolute right-0.5 top-0.5 size-3.5 rounded-full border-2 border-white bg-coral" />}
        </button>
      )}

      {/* The panel */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={t("title")}
          className="app-sheet-up fixed inset-x-0 bottom-0 z-50 flex h-[min(42rem,92dvh)] flex-col overflow-hidden rounded-t-3xl bg-white shadow-[0_24px_70px_-20px_rgba(13,27,42,0.45)] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:h-[min(40rem,calc(100dvh-3rem))] sm:w-[24rem] sm:rounded-3xl"
        >
          <header className="relative flex items-center gap-3 bg-gradient-to-br from-navy via-[#1b2a6b] to-lilac px-5 pb-5 pt-4 text-white">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-white/95 shadow-inner">
              <IkaAvatar className="size-8" thinking={busy} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-base font-extrabold leading-tight">{t("title")}</p>
              <p className="flex items-center gap-1.5 text-xs text-white/80">
                <span className="size-2 rounded-full bg-mint" aria-hidden="true" />
                {t("subtitle")}
              </p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white" aria-label={t("close")}>
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-sand px-4 py-4 text-sm leading-6">
            <div className="flex gap-2">
              <IkaAvatar className="mt-1 size-7 shrink-0" />
              <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5 text-text-primary shadow-sm">
                <p>{t("intro")}</p>
              </div>
            </div>

            {messages.length === 0 && (
              <div className="grid gap-2 pl-9">
                {([
                  ["find_tutor", Search, "bg-blue-50 text-blue"],
                  ["become_tutor", GraduationCap, "bg-sun-50 text-navy"],
                  ["learn_more", Sparkles, "bg-lilac-50 text-lilac"],
                ] as const).map(([key, Icon, tone]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => start(key)}
                    className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-3.5 py-3 text-left transition hover:-translate-y-0.5 hover:border-lilac-100 hover:shadow-md"
                  >
                    <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl", tone)}>
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-navy">{t(`starters.${key}.label`)}</span>
                      <span className="block text-xs text-text-secondary">{t(`starters.${key}.hint`)}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end">
                  <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tr-md bg-blue px-3.5 py-2.5 text-white">{m.text}</p>
                </div>
              ) : (
                <div key={i} className="flex gap-2">
                  <IkaAvatar className="mt-1 size-7 shrink-0" />
                  <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5 text-text-primary shadow-sm">
                    <AnswerText text={m.text} />
                  </div>
                </div>
              ),
            )}

            {busy && (
              <div className="flex gap-2" aria-live="polite">
                <IkaAvatar className="mt-1 size-7 shrink-0" thinking />
                <div className="flex items-center gap-1 rounded-2xl rounded-tl-md bg-white px-4 py-3 shadow-sm">
                  <span className="sr-only">{t("typing")}</span>
                  {[0, 1, 2].map((d) => (
                    <span key={d} aria-hidden="true" className="size-1.5 animate-bounce rounded-full bg-lilac" style={{ animationDelay: `${d * 140}ms` }} />
                  ))}
                </div>
              </div>
            )}

            {contactOpen && (
              <div className="rounded-2xl border border-lilac-100 bg-white p-4 shadow-sm">
                {contactState === "sent" ? (
                  <div className="text-center">
                    <p className="text-sm font-bold text-navy">{t("contact.sentTitle")}</p>
                    <p className="mt-1 text-xs leading-5 text-text-secondary">{t("contact.sentBody")}</p>
                  </div>
                ) : (
                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      void sendContact(event.currentTarget);
                    }}
                    className="space-y-2.5"
                  >
                    <p className="flex items-center gap-2 text-sm font-bold text-navy">
                      <Mail className="size-4 text-lilac" aria-hidden="true" />
                      {t("contact.title")}
                    </p>
                    <p className="text-xs leading-5 text-text-secondary">{t("contact.body")}</p>
                    <input name="name" autoComplete="name" maxLength={80} placeholder={t("contact.name")} className="w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm focus:border-lilac focus:outline-none focus:ring-2 focus:ring-lilac-100" />
                    <input name="email" type="email" required autoComplete="email" maxLength={200} placeholder={t("contact.email")} className="w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm focus:border-lilac focus:outline-none focus:ring-2 focus:ring-lilac-100" />
                    <textarea name="message" required minLength={2} maxLength={2000} rows={3} defaultValue={lastQuestion} placeholder={t("contact.message")} className="w-full resize-none rounded-xl border border-neutral-200 px-3 py-2 text-sm focus:border-lilac focus:outline-none focus:ring-2 focus:ring-lilac-100" />
                    {contactState === "error" && <p role="alert" className="text-xs font-semibold text-error">{t("contact.error")}</p>}
                    <button type="submit" disabled={contactState === "sending"} className="w-full rounded-full bg-navy px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue disabled:opacity-60">
                      {contactState === "sending" ? t("contact.sending") : t("contact.send")}
                    </button>
                    <p className="text-[11px] leading-4 text-text-muted">
                      {t("contact.privacy")}{" "}
                      <Link href="/privacy" className="underline">{t("contact.privacyLink")}</Link>
                    </p>
                  </form>
                )}
              </div>
            )}
          </div>

          <footer className="border-t border-neutral-100 bg-white px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2.5 sm:pb-3">
            {!unavailable && (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  void ask(input);
                }}
                className="flex items-end gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2 focus-within:border-lilac focus-within:ring-2 focus-within:ring-lilac-100"
              >
                <label htmlFor="welcome-chat-input" className="sr-only">{t("placeholder")}</label>
                <textarea
                  id="welcome-chat-input"
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={MAX_CHARS}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void ask(input);
                    }
                  }}
                  placeholder={t("placeholder")}
                  className="max-h-28 flex-1 resize-none bg-transparent py-1.5 text-sm text-text-primary outline-none placeholder:text-neutral-400"
                />
                <button type="submit" disabled={busy || !input.trim()} className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue text-white transition hover:bg-blue-hover disabled:bg-neutral-200 disabled:text-neutral-400" aria-label={t("send")}>
                  <ArrowUp className="size-4.5" aria-hidden="true" />
                </button>
              </form>
            )}
            <div className="mt-2 flex items-center justify-between px-1 text-[11px] text-text-muted">
              <span>{t("disclaimer")}</span>
              {!contactOpen && (
                <button type="button" onClick={() => setContactOpen(true)} className="font-semibold text-lilac hover:underline">
                  {t("talkToTeam")}
                </button>
              )}
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}
