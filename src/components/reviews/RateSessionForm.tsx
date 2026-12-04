"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { submitReviewAction } from "@/lib/actions/reviews";

/** RATINGS1 — five tappable stars and an optional private comment. */
export function RateSessionForm({ bookingId, tutorFirstName, initialRating = 0 }: { bookingId: string; tutorFirstName: string; initialRating?: number }) {
  const t = useTranslations("reviews");
  const [state, formAction, pending] = useActionState(submitReviewAction, undefined);
  const [rating, setRating] = useState(initialRating >= 1 && initialRating <= 5 ? Math.round(initialRating) : 0);
  const [hover, setHover] = useState(0);

  if (state?.ok) {
    return (
      <p role="status" className="flex items-center gap-2 rounded-md bg-success-light px-3 py-2 text-sm font-semibold text-success">
        <Stars value={state.rating ?? rating} /> {t("thanks")}
      </p>
    );
  }

  const shown = hover || rating;
  return (
    <form action={formAction} className="flex w-full flex-col gap-3 rounded-lg border border-sun/40 bg-sun/10 p-4">
      <p className="text-sm font-bold text-navy">{t("prompt", { name: tutorFirstName })}</p>
      <div role="radiogroup" aria-label={t("starsLabel")} className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rating === n}
            aria-label={t("starN", { count: n })}
            onClick={() => setRating(n)}
            onMouseEnter={() => setHover(n)}
            className="rounded p-1 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-focus"
          >
            <Star className={`size-8 ${n <= shown ? "fill-sun text-sun" : "text-neutral-300"}`} aria-hidden />
          </button>
        ))}
        {shown > 0 && <span className="ml-2 text-sm font-semibold text-slate">{t(`labels.${shown}`)}</span>}
      </div>
      <input type="hidden" name="bookingId" value={bookingId} />
      <input type="hidden" name="rating" value={rating} />
      {rating > 0 && (
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-semibold text-navy">{t("commentLabel")}</span>
          <textarea name="comment" rows={3} maxLength={1000} className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-navy outline-none focus:border-blue" />
          <span className="text-xs text-slate">{t("commentPrivate")}</span>
        </label>
      )}
      {state?.error && (
        <p role="alert" className="text-sm font-semibold text-error">
          {t.has(`errors.${state.error}`) ? t(`errors.${state.error}`) : t("errors.generic")}
        </p>
      )}
      <div>
        <Button type="submit" size="sm" disabled={rating === 0 || pending}>
          {pending ? t("sending") : t("submit")}
        </Button>
      </div>
    </form>
  );
}

export function Stars({ value, className = "size-4" }: { value: number; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${className} ${n <= Math.round(value) ? "fill-sun text-sun" : "text-neutral-300"}`} />
      ))}
    </span>
  );
}
