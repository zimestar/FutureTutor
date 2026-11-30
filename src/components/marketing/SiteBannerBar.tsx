"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Gift, X } from "lucide-react";
import { Link } from "@/i18n/navigation";

const DISMISS_KEY = "ft-banner-dismissed";
/** Same key the booking box reads (BookingWidget PROMO_STORAGE_KEY). */
const PROMO_STORAGE_KEY = "ft-promo-code";

/** PROMO1 — the thin promotional bar; dismissible per banner version, remembers its code. */
export function SiteBannerBar({ id, message, ctaLabel, ctaHref, promoCode }: { id: string; message: string; ctaLabel: string | null; ctaHref: string | null; promoCode: string | null }) {
  const t = useTranslations("promoBanner");
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = window.localStorage.getItem(DISMISS_KEY) === id;
    } catch {
      /* blocked storage: show it */
    }
    queueMicrotask(() => setHidden(dismissed));
  }, [id]);

  const remember = () => {
    if (!promoCode) return;
    try {
      window.localStorage.setItem(PROMO_STORAGE_KEY, promoCode);
    } catch {
      /* ignore */
    }
  };
  const dismiss = () => {
    setHidden(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, id);
    } catch {
      /* ignore */
    }
  };

  if (hidden) return null;
  return (
    <div className="relative bg-gradient-to-r from-blue via-[#1d4ed8] to-[#0f766e] text-white" role="region" aria-label={t("label")} data-testid="site-banner">
      <div className="mx-auto flex max-w-6xl items-center gap-x-3 py-2 pl-4 pr-11 text-[13px] sm:flex-wrap sm:justify-center sm:gap-x-4 sm:gap-y-2 sm:px-12 sm:py-2.5 sm:text-center sm:text-sm">
        <span className="inline-flex min-w-0 items-center gap-2 font-semibold">
          <Gift className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate sm:whitespace-normal">{message}</span>
        </span>
        {promoCode && (
          <span className="shrink-0 rounded-md bg-white/15 px-2 py-0.5 font-mono text-xs font-bold tracking-wider ring-1 ring-white/30">{promoCode}</span>
        )}
        {ctaLabel && ctaHref && (
          <Link href={ctaHref} onClick={remember} className="hidden rounded-full bg-white px-3.5 py-1 text-xs font-bold text-navy shadow-sm transition-colors hover:bg-blue-50 sm:inline-flex">
            {ctaLabel}
          </Link>
        )}
      </div>
      <button type="button" onClick={dismiss} aria-label={t("dismiss")} className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-white/80 hover:bg-white/15 hover:text-white">
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
