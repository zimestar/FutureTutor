import { getTranslations } from "next-intl/server";
import { Star } from "lucide-react";
import { Surface } from "@/components/ui/Surface";
import { Link } from "@/i18n/navigation";
import { formatBookingTime } from "@/lib/utils";
import { listSessionsAwaitingReview } from "@/services/tutorReviews";
import { RateSessionForm } from "@/components/reviews/RateSessionForm";

/** RATINGS1 — dashboard card asking the family to rate the latest completed session. */
export async function ReviewPrompt({ userId, studentProfileIds, locale }: { userId: string; studentProfileIds: string[]; locale: string }) {
  const awaiting = await listSessionsAwaitingReview(userId, studentProfileIds);
  if (awaiting.length === 0) return null;
  const [t, tSubjects] = await Promise.all([getTranslations({ locale, namespace: "reviews" }), getTranslations({ locale, namespace: "subjects.items" })]);
  const latest = awaiting[0];
  const tutorFirstName = latest.tutorProfile.user.name?.split(" ")[0] ?? "";

  return (
    <Surface className="mt-6 border-sun/40" aria-labelledby="review-prompt-title">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-sun text-navy"><Star className="size-5" aria-hidden /></span>
        <div className="min-w-0 flex-1">
          <h2 id="review-prompt-title" className="text-lg font-bold text-text-primary">{t("dashboardTitle")}</h2>
          <p className="mt-1 text-sm text-text-secondary">
            {tSubjects(latest.subject.slug)} · {formatBookingTime(latest.startAt, latest.timezone, locale)}
          </p>
          <div className="mt-4">
            <RateSessionForm bookingId={latest.id} tutorFirstName={tutorFirstName} />
          </div>
          {awaiting.length > 1 && (
            <Link href="/dashboard/bookings" className="mt-3 inline-block text-sm font-semibold text-blue hover:text-blue-hover">
              {t("more", { count: awaiting.length - 1 })}
            </Link>
          )}
        </div>
      </div>
    </Surface>
  );
}
