"use client";

import type { ComponentType } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * MOBILE-APP1 — native-style bottom tab bar for phones (hidden from lg up).
 * Four destinations plus an optional trailing action (e.g. "More" opening the
 * full navigation). Respects the iPhone home-indicator safe area; the active
 * tab gets a soft pill behind its icon, like iOS/Material tab bars.
 */
export interface MobileTab {
  key: string;
  href: string;
  label: string;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;
  active: boolean;
}

export function MobileTabBar({ tabs, ariaLabel, action }: { tabs: MobileTab[]; ariaLabel: string; action?: { label: string; icon: MobileTab["icon"]; onClick: () => void; expanded?: boolean; controls?: string } }) {
  const columns = tabs.length + (action ? 1 : 0);
  return (
    <>
      {/* Reserves room so the last content is never hidden behind the bar. */}
      <div aria-hidden="true" className="h-[calc(4.25rem+env(safe-area-inset-bottom))] lg:hidden" />
      <nav
        aria-label={ariaLabel}
        data-testid="mobile-tab-bar"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200/80 bg-white/90 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgba(13,27,42,0.25)] backdrop-blur-xl lg:hidden"
      >
        <ul className="mx-auto grid max-w-xl" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <li key={tab.key}>
                <Link
                  href={tab.href}
                  aria-current={tab.active ? "page" : undefined}
                  className="app-press flex h-[4.25rem] flex-col items-center justify-center gap-1 text-[11px] font-semibold leading-none"
                >
                  <span className={cn("flex h-8 w-14 items-center justify-center rounded-full transition-colors duration-200", tab.active ? "bg-blue-50 text-blue" : "text-neutral-500")}>
                    <Icon className="size-[22px]" aria-hidden="true" />
                  </span>
                  <span className={cn("max-w-full truncate px-1", tab.active ? "text-blue" : "text-neutral-600")}>{tab.label}</span>
                </Link>
              </li>
            );
          })}
          {action && (
            <li>
              <button
                type="button"
                onClick={action.onClick}
                aria-expanded={action.expanded}
                aria-controls={action.controls}
                className="app-press flex h-[4.25rem] w-full flex-col items-center justify-center gap-1 text-[11px] font-semibold leading-none text-neutral-600"
              >
                <span className="flex h-8 w-14 items-center justify-center rounded-full text-neutral-500">
                  <action.icon className="size-[22px]" aria-hidden="true" />
                </span>
                <span className="max-w-full truncate px-1">{action.label}</span>
              </button>
            </li>
          )}
        </ul>
      </nav>
    </>
  );
}
