import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { SectionIntro } from "@/components/marketing/SectionIntro";
import { PromoVideo } from "@/components/marketing/PromoVideo";

const FILMS = {
  home: { src: "/videos/futuretutor-parents-en.mp4", poster: "/videos/futuretutor-parents-en.jpg", dark: false },
  tutors: { src: "/videos/futuretutor-tutors-en.mp4", poster: "/videos/futuretutor-tutors-en.jpg", dark: true },
} as const;

/** ADS3 — the promotional film of a landing page (parents on the home page, tutors on /become-a-tutor). English for now. */
export async function PromoVideoSection({ film, locale, className }: { film: keyof typeof FILMS; locale: string; className?: string }) {
  const t = await getTranslations({ locale, namespace: "promoVideo" });
  const f = FILMS[film];
  const note = t("languageNote");
  return (
    <Section className={className} ariaLabelledby={`promo-video-${film}`}>
      <div id={`promo-video-${film}`}>
        <SectionIntro eyebrow={t(`${film}.eyebrow`)} title={t(`${film}.title`)} description={t(`${film}.description`)} />
      </div>
      <div className="reveal mt-10 md:mt-12">
        <PromoVideo src={f.src} poster={f.poster} dark={f.dark} title={t(`${film}.videoTitle`)} playLabel={t(`${film}.play`)} />
        {note ? <p className="mt-4 text-center text-sm text-text-muted">{note}</p> : null}
      </div>
    </Section>
  );
}
