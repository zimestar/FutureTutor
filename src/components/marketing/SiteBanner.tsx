import { getActiveSiteBanner, type BannerPlacement } from "@/services/promotions";
import { SiteBannerBar } from "@/components/marketing/SiteBannerBar";

/**
 * PROMO1 — the promotional banner of a placement (HOME: home page and tutor
 * search; TUTOR_LANDING: become a tutor), edited from /admin/promotions.
 * Renders nothing when no banner is active. Server component.
 */
export async function SiteBanner({ placement, locale }: { placement: BannerPlacement; locale: string }) {
  const banner = await getActiveSiteBanner(placement);
  if (!banner) return null;
  const fr = locale === "fr";
  return (
    <SiteBannerBar
      id={`${banner.placement}:${banner.updatedAt.getTime()}`}
      message={fr ? banner.messageFr : banner.messageEn}
      ctaLabel={(fr ? banner.ctaLabelFr : banner.ctaLabelEn) ?? null}
      ctaHref={banner.ctaHref}
      promoCode={banner.promoCode}
    />
  );
}
