"use client";

import { useEffect, useState } from "react";
import { CalendarCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * MOBILE-APP1 — on a tutor profile, phones get a "Book" bar pinned just above
 * the tab bar. Tapping it scrolls to the booking card; the bar hides itself
 * while that card is on screen so it never covers the slots.
 */
export function MobileBookBar({ targetId, title, subtitle, cta }: { targetId: string; title: string; subtitle: string; cta: string }) {
  const [targetVisible, setTargetVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setTargetVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white/95 p-2.5 pl-4 shadow-[0_12px_32px_-12px_rgba(13,27,42,0.35)] backdrop-blur-xl transition-[transform,opacity] duration-300 lg:hidden",
        targetVisible ? "pointer-events-none translate-y-4 opacity-0" : "translate-y-0 opacity-100"
      )}
      aria-hidden={targetVisible}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-navy">{title}</p>
        <p className="truncate text-xs text-text-secondary">{subtitle}</p>
      </div>
      <button
        type="button"
        tabIndex={targetVisible ? -1 : undefined}
        onClick={() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" })}
        className="app-press inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-blue px-4 text-sm font-bold text-white shadow-(--shadow-action)"
      >
        <CalendarCheck className="size-4" aria-hidden="true" />
        {cta}
      </button>
    </div>
  );
}
