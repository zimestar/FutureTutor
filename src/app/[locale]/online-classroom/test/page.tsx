import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Navigation";
import { EquipmentCheck } from "@/components/video/EquipmentCheck";
import { publicPageMetadata } from "@/lib/publicMetadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "equipmentCheck" });
  return publicPageMetadata({ locale, path: "/online-classroom/test", title: t("metaTitle"), description: t("metaDescription") });
}

/** CLASSROOM-CHECK — public equipment test page (no account needed). */
export default async function EquipmentCheckPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tClassroom] = await Promise.all([
    getTranslations({ locale, namespace: "equipmentCheck" }),
    getTranslations({ locale, namespace: "infoPages.classroom" }),
  ]);
  return (
    <MarketingShell>
      <Section className="border-b border-border bg-white py-3.5 md:py-3.5">
        <Breadcrumbs items={[{ label: tClassroom("breadcrumb"), href: "/online-classroom" }, { label: t("breadcrumb") }]} />
      </Section>
      <Section className="bg-canvas">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue">{t("eyebrow")}</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-navy md:text-5xl">{t("title")}</h1>
        <p className="mt-3 max-w-2xl leading-7 text-text-secondary">{t("description")}</p>
        <div className="mt-8">
          <EquipmentCheck />
        </div>
      </Section>
    </MarketingShell>
  );
}
