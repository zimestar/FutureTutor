import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { adminNavItems } from "@/lib/adminNav";
import { requireAdminPermission } from "@/services/adminPermissions";
import { hasAdminPermission } from "@/lib/adminPermission";
import { getSiteBanner, listPromotionsWithStats } from "@/services/promotions";
import { PromotionForm, PromotionRowActions, SiteBannerForm, type BannerValues } from "@/components/admin/PromotionForms";

/** PROMO1 — promotional codes and site banners (read: ADMIN_PRICING_READ, edit: ADMIN_PRICING_MANAGE). */
export default async function AdminPromotionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await auth();
  const user = session?.user;
  if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
    redirect({ href: "/login", locale });
    return;
  }
  await requireAdminPermission(session, "ADMIN_PRICING_READ");
  const [t, tNav, canManage, promotions, homeBanner, tutorBanner] = await Promise.all([
    getTranslations({ locale, namespace: "admin.promotions" }),
    getTranslations({ locale, namespace: "dashboard.nav" }),
    hasAdminPermission(user, "ADMIN_PRICING_MANAGE"),
    listPromotionsWithStats(),
    getSiteBanner("HOME"),
    getSiteBanner("TUTOR_LANDING"),
  ]);
  const money = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { style: "currency", currency: "CAD" });
  const day = new Intl.DateTimeFormat(locale === "fr" ? "fr-CA" : "en-CA", { dateStyle: "medium", timeZone: "America/Edmonton" });
  const now = new Date();

  const homeDefaults: BannerValues = {
    messageFr: "Première séance : 10 $ de rabais avec le code",
    messageEn: "First session: $10 off with code",
    ctaLabelFr: "Trouver mon tuteur",
    ctaLabelEn: "Find my tutor",
    ctaHref: "/find-tutors",
    promoCode: "BIENVENUE10",
    isActive: false,
    startsAt: null,
    endsAt: null,
  };
  const tutorDefaults: BannerValues = {
    messageFr: "Les 50 premiers tuteurs approuvés reçoivent le badge Fondateur et une mise en avant",
    messageEn: "The first 50 approved tutors get the Founder badge and a featured spot",
    ctaLabelFr: "Postuler",
    ctaLabelEn: "Apply",
    ctaHref: "/signup?role=tutor",
    promoCode: null,
    isActive: false,
    startsAt: null,
    endsAt: null,
  };

  const status = (p: (typeof promotions)[number]) =>
    !p.isActive ? "inactive" : p.startsAt > now ? "scheduled" : p.endsAt && p.endsAt <= now ? "expired" : p.maxRedemptions != null && p.redemptions >= p.maxRedemptions ? "exhausted" : "live";

  return (
    <DashboardShell navItems={await adminNavItems(tNav, user)} userName={user.name ?? ""}>
      <PageHeader title={t("title")} description={t("description")} />

      <section className="mt-8">
        <h2 className="text-lg font-bold text-navy">{t("codesTitle")}</h2>
        {promotions.length === 0 ? (
          <p className="mt-3 rounded-xl border border-dashed border-neutral-300 bg-white p-8 text-center text-slate">{t("empty")}</p>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-off-white text-xs uppercase tracking-wide text-slate">
                <tr>
                  <th className="px-4 py-3">{t("table.code")}</th>
                  <th className="px-4 py-3">{t("table.discount")}</th>
                  <th className="px-4 py-3">{t("table.uses")}</th>
                  <th className="px-4 py-3">{t("table.cost")}</th>
                  <th className="px-4 py-3">{t("table.period")}</th>
                  <th className="px-4 py-3">{t("table.status")}</th>
                  {canManage && <th className="px-4 py-3" />}
                </tr>
              </thead>
              <tbody>
                {promotions.map((p) => (
                  <tr key={p.id} className="border-t border-neutral-100 align-top">
                    <td className="px-4 py-3">
                      <p className="font-mono font-bold text-navy">{p.code}</p>
                      <p className="text-xs text-slate">{p.name}</p>
                    </td>
                    <td className="px-4 py-3 text-navy">
                      {p.discountType === "AMOUNT" ? money.format(p.discountValue / 100) : `${p.discountValue} %${p.maxDiscountCents ? ` (max ${money.format(p.maxDiscountCents / 100)})` : ""}`}
                      {p.firstBookingOnly && <p className="text-xs text-slate">{t("firstBookingOnlyShort")}</p>}
                    </td>
                    <td className="px-4 py-3 text-navy">{p.redemptions}{p.maxRedemptions != null ? ` / ${p.maxRedemptions}` : ""}</td>
                    <td className="px-4 py-3 text-navy">{money.format(p.totalDiscountCents / 100)}</td>
                    <td className="px-4 py-3 text-xs text-slate">{day.format(p.startsAt)} → {p.endsAt ? day.format(p.endsAt) : t("noEnd")}</td>
                    <td className="px-4 py-3">
                      <Badge variant={status(p) === "live" ? "mint" : "outline"}>{t(`statuses.${status(p)}`)}</Badge>
                    </td>
                    {canManage && (
                      <td className="px-4 py-3 text-right">
                        <PromotionRowActions
                          promotion={{
                            id: p.id,
                            code: p.code,
                            name: p.name,
                            discountType: p.discountType,
                            discountValue: p.discountValue,
                            maxDiscountCents: p.maxDiscountCents,
                            firstBookingOnly: p.firstBookingOnly,
                            maxRedemptions: p.maxRedemptions,
                            startsAt: p.startsAt,
                            endsAt: p.endsAt,
                            redemptions: p.redemptions,
                            isActive: p.isActive,
                          }}
                        />
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {canManage && (
        <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5">
          <h2 className="mb-4 text-lg font-bold text-navy">{t("createTitle")}</h2>
          <PromotionForm />
        </section>
      )}

      <section className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
        {(
          [
            ["HOME", homeBanner, homeDefaults],
            ["TUTOR_LANDING", tutorBanner, tutorDefaults],
          ] as const
        ).map(([placement, banner, defaults]) => (
          <div key={placement} className="rounded-2xl border border-neutral-200 bg-white p-5">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-navy">{t(`banner.placements.${placement}`)}</h2>
              <Badge variant={banner?.isActive ? "mint" : "outline"}>{banner?.isActive ? t("banner.on") : t("banner.off")}</Badge>
            </div>
            {canManage ? (
              <SiteBannerForm placement={placement} values={banner} defaults={defaults} />
            ) : (
              <p className="text-sm text-navy">{banner ? (locale === "fr" ? banner.messageFr : banner.messageEn) : "—"}</p>
            )}
          </div>
        ))}
      </section>
    </DashboardShell>
  );
}
