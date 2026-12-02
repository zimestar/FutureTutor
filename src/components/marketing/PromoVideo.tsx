"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * ADS3 — the "One Line" promotional film on a landing page. Only the poster
 * loads with the page; the video is fetched when the visitor presses play
 * (with sound: the voice-over carries the message).
 */
export function PromoVideo({ src, poster, title, playLabel, dark = false }: { src: string; poster: string; title: string; playLabel: string; dark?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    // The element already exists (preload="none"), so play() stays inside the click gesture.
    void ref.current?.play().catch(() => undefined);
  };

  return (
    <div className={cn("relative mx-auto aspect-video w-full max-w-5xl overflow-hidden rounded-[1.75rem] shadow-(--shadow-pop) ring-1", dark ? "bg-navy ring-white/10" : "bg-[#F6F4EF] ring-black/5")}>
      <video
        ref={ref}
        className="absolute inset-0 size-full"
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        title={title}
        aria-label={title}
      />
      {!started && (
        <button
          type="button"
          onClick={start}
          className="group absolute inset-0 flex items-center justify-center bg-navy/10 transition-colors hover:bg-navy/20 focus-visible:outline-none"
          aria-label={playLabel}
        >
          <span className="flex items-center gap-3 rounded-full bg-white/95 py-3 pl-3 pr-6 text-base font-bold text-navy shadow-(--shadow-pop) transition-transform group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-blue/40 sm:text-lg">
            <span className="flex size-11 items-center justify-center rounded-full bg-blue text-white sm:size-12">
              <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
            </span>
            {playLabel}
          </span>
        </button>
      )}
    </div>
  );
}
