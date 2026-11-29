import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { adminNavItems } from "@/lib/adminNav";
import { requireActiveAdmin, requireAdminPermission } from "@/services/adminPermissions";
import { advanceReferrals, listReferralsForAdmin, TUTOR_REFERRAL_QUALIFYING_SESSIONS } from "@/services/tutorReferrals";
import { PayReferralBonusButton } from "@/components/admin/PayReferralBonusButton";
import { listFamilyReferralsForAdmin } from "@/services/familyReferrals";

/**
 * REFERRAL1 — tutor referrals and their bonuses. Viewing needs
 * ADMIN_PAYMENTS_READ; paying a bonus is reserved to the super administrator.
 */
export default async function AdminReferralsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await auth();
  const user = session?.user;
  if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
    redirect({ href: "/login", locale });
    return;
  }
  await requireAdminPermission(session, "ADMIN_PAYMENTS_READ");
  const admin = await requireActiveAdmin(session);
  // Bring statuses up to date before showing them (idempotent).
  await advanceReferrals().catch(() => undefined);
  const [t, tNav, referrals, tFam, familyReferrals] = await Promise.all([getTranslations({ locale, namespace: "admin.referrals" }), getTranslations({ locale, namespace: "dashboard.nav" }), listReferralsForAdmin(), getTranslations({ locale, namespace: "familyReferralsAdmin" }), listFamilyReferralsForAdmin()]);
  const money = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { style: "currency", currency: "CAD" });
  const day = new Intl.DateTimeFormat(locale === "fr" ? "fr-CA" : "en-CA", { dateStyle: "medium", timeZone: "America/Edmonton" });
  const due = referrals.filter((r) => r.status === "QUALIFIED");
  const paidTotal = referrals.filter((r) => r.status === "REWARDED").reduce((sum, r) => sum + r.rewardCents, 0);

  return (
    <DashboardShell navItems={await adminNavItems(tNav, user)} userName={user.name ?? ""}>
      <PageHeader title={t("title")} description={t("description", { sessions: TUTOR_REFERRAL_QUALIFYING_SESSIONS })} />

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <p className="text-sm text-slate">{t("stats.invited")}</p>
          <p className="mt-1 text-2xl font-extrabold text-navy">{referrals.length}</p>
        </div>
        <div className="rounded-2xl border border-mint/30 bg-mint-50 p-4">
          <p className="text-sm text-slate">{t("stats.due")}</p>
          <p className="mt-1 text-2xl font-extrabold text-navy">{due.length}</p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <p className="text-sm text-slate">{t("stats.paid")}</p>
          <p className="mt-1 text-2xl font-extrabold text-navy">{money.format(paidTotal / 100)}</p>
        </div>
      </div>

      {referrals.length === 0 ? (
        <p className="mt-8 rounded-xl border border-dashed border-neutral-300 bg-white p-10 text-center text-slate">{t("empty")}</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-off-white text-xs uppercase tracking-wide text-slate">
              <tr>
                <th className="px-4 py-3">{t("table.referrer")}</th>
                <th className="px-4 py-3">{t("table.invitee")}</th>
                <th className="px-4 py-3">{t("table.invited")}</th>
                <th className="px-4 py-3">{t("table.status")}</th>
                <th className="px-4 py-3 text-right">{t("table.bonus")}</th>
              </tr>
            </thead>
            <tbody>
              {referrals.map((r) => (
                <tr key={r.id} className="border-t border-neutral-100 align-top">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-navy">{r.referrer?.user.name ?? "—"}</p>
                    <p className="text-xs text-slate">{r.referrer?.user.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-navy">{r.invitee?.user.name ?? r.inviteeEmail}</p>
                    {r.invitee && <p className="text-xs text-slate">{r.invitee.user.email}</p>}
                  </td>
                  <td className="px-4 py-3 text-slate">{day.format(r.invitedAt)}</td>
                  <td className="px-4 py-3">
                    <Badge variant={r.status === "QUALIFIED" || r.status === "REWARDED" ? "mint" : "outline"}>{t(`statuses.${r.status}`)}</Badge>
                    {r.rewardFailureReason && r.status === "QUALIFIED" && <p className="mt-1 max-w-xs text-xs text-[#c2410c]">{r.rewardFailureReason}</p>}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {r.status === "QUALIFIED" && admin.role === "SUPER_ADMIN" ? (
                      r.referrer?.stripeConnectStatus === "ACTIVE" ? (
                        <PayReferralBonusButton referralId={r.id} amountLabel={money.format(r.rewardCents / 100)} referrerName={r.referrer.user.name ?? ""} />
                      ) : (
                        <span className="text-xs font-semibold text-[#b45309]">{t("connectNotReady")}</span>
                      )
                    ) : r.status === "REWARDED" ? (
                      <span className="text-sm font-semibold text-[#047857]">{t("paidOn", { date: r.rewardedAt ? day.format(r.rewardedAt) : "" })}</span>
                    ) : (
                      <span className="text-slate">{money.format(r.rewardCents / 100)}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* FAMILY-REFERRAL1 — families invited by families (rewards are personal codes, nothing to pay). */}
      <section className="mt-12" aria-labelledby="family-referrals-title">
        <h2 id="family-referrals-title" className="text-xl font-bold text-navy">{tFam("title")}</h2>
        <p className="mt-1 max-w-3xl text-sm text-slate">{tFam("description")}</p>
        {familyReferrals.length === 0 ? (
          <p className="mt-4 rounded-xl border border-dashed border-neutral-300 bg-white p-8 text-center text-slate">{tFam("empty")}</p>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-off-white text-xs uppercase tracking-wide text-slate">
                <tr>
                  <th className="px-4 py-3">{tFam("referrer")}</th>
                  <th className="px-4 py-3">{tFam("referee")}</th>
                  <th className="px-4 py-3">{tFam("signedUp")}</th>
                  <th className="px-4 py-3">{tFam("status")}</th>
                  <th className="px-4 py-3">{tFam("welcomeCode")}</th>
                  <th className="px-4 py-3">{tFam("rewardCode")}</th>
                </tr>
              </thead>
              <tbody>
                {familyReferrals.map((r) => (
                  <tr key={r.id} className="border-t border-neutral-100 align-top">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-navy">{r.referrer?.name ?? tFam("none")}</p>
                      <p className="text-xs text-slate">{r.referrer?.email}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-navy">{r.referee?.name ?? tFam("none")}</p>
                      <p className="text-xs text-slate">{r.referee?.email}</p>
                    </td>
                    <td className="px-4 py-3 text-slate">{day.format(r.signedUpAt)}</td>
                    <td className="px-4 py-3"><Badge variant={r.status === "QUALIFIED" ? "mint" : "outline"}>{tFam(`statuses.${r.status}`)}</Badge></td>
                    {[r.welcome, r.reward].map((code, index) => (
                      <td key={index} className="px-4 py-3">
                        {code ? (
                          <>
                            <p className="font-mono text-xs font-bold text-navy">{code.code}</p>
                            <p className="text-xs text-slate">{money.format(code.amountCents / 100)} · {code.used ? tFam("used") : code.expired ? tFam("expired") : tFam("available")}</p>
                          </>
                        ) : (
                          <span className="text-slate">{tFam("none")}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </DashboardShell>
  );
}
