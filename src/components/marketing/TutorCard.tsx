import { useLocale, useTranslations } from "next-intl";
import { Star, MapPin, Laptop } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { FavoriteButton } from "@/components/marketing/FavoriteButton";
import { formatHourlyRate } from "@/lib/utils";
import type { TutorCardData } from "@/types/tutor";
import { hasPublicRating } from "@/lib/ratings";

export function TutorCard({ tutor }: { tutor: TutorCardData }) {
  const locale = useLocale();
  const t = useTranslations("tutorCard");
  const priceFromCad = tutor.priceFromCents != null ? tutor.priceFromCents / 100 : null;

  return (
    <Card className="relative flex h-full flex-col rounded-2xl p-4 hover:shadow-card-hover sm:rounded-lg sm:p-5">
      <div className="flex items-start gap-4">
        <Avatar name={tutor.firstName} src={tutor.image ?? undefined} size={52} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-bold text-navy">{tutor.firstName}</h3>
          <p className="text-sm font-semibold text-slate">{tutor.headline}</p>
          {hasPublicRating(tutor) && (
            <div className="mt-1 flex items-center gap-1 text-sm">
              <Star size={14} className="text-warning" fill="currentColor" strokeWidth={0} />
              <span className="font-bold text-navy">{tutor.rating.toFixed(1)}</span>
              <span className="text-slate">{t("reviews", { count: tutor.reviewCount })}</span>
            </div>
          )}
        </div>
        {tutor.isFavorited !== undefined && (
          <div className="relative z-10"><FavoriteButton tutorProfileId={tutor.id} initialFavorited={tutor.isFavorited} /></div>
        )}
      </div>

      {tutor.badges.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tutor.badges.map((badge) => (
            <Badge key={badge} variant={badge === "topTutor" ? "mint" : "blue"}>
              {t(`badges.${badge}`)}
            </Badge>
          ))}
        </div>
      )}

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-600 sm:mt-4">{tutor.bio}</p>

      <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4">
        {tutor.subjectLabels.map((label) => (
          <Badge key={label} variant="neutral">
            {label}
          </Badge>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate sm:mt-4">
        <span className="flex items-center gap-1">
          <Laptop size={14} aria-hidden="true" />
          {t(`mode.${tutor.learningMode}`)}
        </span>
        {tutor.city && (
          <span className="flex items-center gap-1">
            <MapPin size={14} aria-hidden="true" />
            {tutor.city}
          </span>
        )}
        <span>{t("yearsExperience", { count: tutor.yearsExperience })}</span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-3 sm:mt-5 sm:pt-4">
        {priceFromCad != null ? (
          <p className="text-lg font-extrabold text-navy">
            {t("priceFrom")} {formatHourlyRate(priceFromCad, locale)}
          </p>
        ) : (
          <p className="text-sm font-semibold text-slate">{t("pricingCalculatedPerSession")}</p>
        )}
        <Link
          href={`/tutors/${tutor.slug}`}
          className="text-sm font-bold text-blue after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] hover:text-blue-hover"
        >
          {t("viewProfile")} →
        </Link>
      </div>
    </Card>
  );
}
