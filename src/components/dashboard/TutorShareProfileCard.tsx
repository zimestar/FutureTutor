import { getTranslations } from "next-intl/server";
import { ExternalLink } from "lucide-react";
import { Surface } from "@/components/ui/Surface";
import { ShareTutorProfile } from "@/components/marketing/ShareTutorProfile";

/**
 * TUTOR-SHARE1 — approved tutors are invited to share their public profile. The
 * preview is the very card Facebook / WhatsApp / LinkedIn will show.
 */
export async function TutorShareProfileCard({ locale, slug }: { locale: string; slug: string }) {
  const t = await getTranslations({ locale, namespace: "tutorShare" });
  const lang = locale === "fr" ? "fr" : "en";
  return (
    <Surface className="mt-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-blue">{t("dashboardEyebrow")}</p>
          <h2 className="mt-1 text-xl font-bold text-navy">{t("dashboardTitle")}</h2>
          <p className="mt-2 text-sm leading-6 text-text-secondary">{t("dashboardDescription")}</p>
          <ShareTutorProfile
            className="mt-4"
            locale={lang}
            slug={slug}
            labels={{
              share: t("share"),
              copy: t("copy"),
              copied: t("copied"),
              message: t("ownerMessage"),
              facebook: t("onFacebook"),
              whatsapp: t("onWhatsapp"),
              linkedin: t("onLinkedin"),
            }}
          />
          <a href={`/${lang}/tutors/${slug}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-blue hover:underline">
            {t("viewPublicProfile")}
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/${lang}/tutors/${slug}/opengraph-image`}
          alt={t("previewAlt")}
          width={1200}
          height={630}
          loading="lazy"
          className="h-auto w-full rounded-xl border border-border shadow-(--shadow-card)"
        />
      </div>
    </Surface>
  );
}
