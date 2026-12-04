"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { submitImmersionLeadAction } from "@/lib/actions/immersionLead";
import { IMMERSION_GRADES, IMMERSION_NEEDS, IMMERSION_SUBJECTS } from "@/lib/immersionCampaign";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const field = "w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-[15px] text-navy shadow-sm transition placeholder:text-neutral-400 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue-100";
const label = "mb-1.5 block text-sm font-semibold text-navy";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;

/** IMMERSION1 — the short request form of the /immersion landing page. */
export function ImmersionLeadForm() {
  const t = useTranslations("immersionPage.form");
  const locale = useLocale() === "en" ? "en" : "fr";
  const [state, action, pending] = useActionState(submitImmersionLeadAction, undefined);
  const [need, setNeed] = useState<(typeof IMMERSION_NEEDS)[number]>("homework");
  const formRef = useRef<HTMLFormElement>(null);

  // Keep the visitor's source (UTM) for the whole visit, and copy it into the
  // hidden fields (DOM only: the server render never sees the URL's query).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = Object.fromEntries(UTM_KEYS.map((k) => [k, params.get(k) ?? ""]).filter(([, v]) => v));
    if (Object.keys(fromUrl).length) sessionStorage.setItem("ft_immersion_utm", JSON.stringify(fromUrl));
    let utm: Record<string, string> = fromUrl;
    if (!Object.keys(utm).length) {
      try {
        utm = JSON.parse(sessionStorage.getItem("ft_immersion_utm") ?? "{}");
      } catch {
        utm = {};
      }
    }
    for (const k of UTM_KEYS) {
      const input = formRef.current?.elements.namedItem(k);
      if (input instanceof HTMLInputElement) input.value = typeof utm[k] === "string" ? utm[k] : "";
    }
  }, [state]);

  useEffect(() => {
    if (state?.sent) trackEvent("signup_started", { locale, user_intent: "find_tutor" });
  }, [state?.sent, locale]);

  if (state?.sent) {
    return (
      <div role="status" className="flex flex-col items-center gap-3 px-2 py-8 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-mint-50"><CheckCircle2 className="size-8 text-mint" aria-hidden="true" /></span>
        <p className="text-xl font-extrabold text-navy">{t("sentTitle")}</p>
        <p className="max-w-sm text-sm leading-6 text-text-secondary">{t("sentBody")}</p>
      </div>
    );
  }

  const err = (name: string) => state?.error === "invalid" && state.field === name;

  return (
    <form ref={formRef} action={action} className="space-y-4">
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {UTM_KEYS.map((k) => <input key={k} type="hidden" name={k} defaultValue="" />)}

      <fieldset>
        <legend className={label}>{t("need")}</legend>
        <div className="grid grid-cols-3 gap-2">
          {IMMERSION_NEEDS.map((value) => (
            <label key={value} className={cn("cursor-pointer rounded-xl border px-2 py-2.5 text-center text-xs font-bold transition sm:text-sm", need === value ? "border-blue bg-blue text-white shadow-sm" : "border-neutral-200 bg-white text-navy hover:border-blue/40")}>
              <input type="radio" name="need" value={value} checked={need === value} onChange={() => setNeed(value)} className="sr-only" />
              {t(`needs.${value}`)}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="im-grade" className={label}>{t("grade")}</label>
          <select id="im-grade" name="grade" required defaultValue="" className={cn(field, err("grade") && "border-error")}>
            <option value="" disabled>{t("choose")}</option>
            {IMMERSION_GRADES.map((g) => <option key={g.value} value={g.value}>{locale === "fr" ? g.fr : g.en}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="im-subject" className={label}>{t("subject")}</label>
          <select id="im-subject" name="subject" required defaultValue="french" className={cn(field, err("subject") && "border-error")}>
            {IMMERSION_SUBJECTS.map((s) => <option key={s} value={s}>{t(`subjects.${s}`)}</option>)}
          </select>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="im-name" className={label}>{t("name")}</label>
          <input id="im-name" name="contactName" required minLength={2} maxLength={120} autoComplete="name" className={cn(field, err("contactName") && "border-error")} />
        </div>
        <div>
          <label htmlFor="im-email" className={label}>{t("email")}</label>
          <input id="im-email" name="contactEmail" type="email" required autoComplete="email" className={cn(field, err("contactEmail") && "border-error")} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="im-phone" className={label}>{t("phone")} <span className="font-normal text-text-muted">{t("optional")}</span></label>
          <input id="im-phone" name="contactPhone" type="tel" maxLength={30} autoComplete="tel" placeholder="780 555-0123" className={cn(field, err("contactPhone") && "border-error")} />
        </div>
        <div>
          <label htmlFor="im-mode" className={label}>{t("mode")}</label>
          <select id="im-mode" name="tutoringMode" defaultValue="ONLINE" className={field}>
            <option value="ONLINE">{t("modes.online")}</option>
            <option value="BOTH">{t("modes.both")}</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="im-message" className={label}>{t("message")} <span className="font-normal text-text-muted">{t("optional")}</span></label>
        <textarea id="im-message" name="message" rows={2} maxLength={2000} placeholder={t("messagePlaceholder")} className={cn(field, "resize-none")} />
      </div>

      <label className="flex items-start gap-2.5 text-xs leading-5 text-text-secondary">
        <input type="checkbox" name="consent" required className="mt-0.5 size-4 shrink-0 accent-blue" />
        <span>
          {t("consent")} <Link href="/privacy" className="font-semibold text-blue underline">{t("privacy")}</Link>
        </span>
      </label>

      {state?.error && (
        <p role="alert" className="rounded-xl bg-error-light px-3 py-2 text-sm font-semibold text-error">
          {state.error === "rateLimited" ? t("rateLimited") : t("invalid")}
        </p>
      )}

      <button type="submit" disabled={pending} className="group flex w-full items-center justify-center gap-2 rounded-full bg-coral px-6 py-3.5 text-base font-extrabold text-navy shadow-[0_12px_24px_-12px_rgba(255,122,89,0.9)] transition hover:-translate-y-0.5 hover:bg-[#ff6a45] disabled:opacity-60">
        {pending ? t("sending") : t("submit")}
        <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
      <p className="flex items-center justify-center gap-1.5 text-xs text-text-muted">
        <Lock className="size-3.5" aria-hidden="true" />
        {t("reassurance")}
      </p>
    </form>
  );
}
