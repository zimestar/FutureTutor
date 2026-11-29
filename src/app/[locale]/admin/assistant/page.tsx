import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { adminNavItems } from "@/lib/adminNav";
import { requireActiveAdmin } from "@/services/adminPermissions";
import { AdminAssistantChat } from "@/components/admin/AdminAssistantChat";
import { isAdminAssistantConfigured } from "@/lib/adminAssistant/config";

/** ADMIN-AI1 — Claude in the admin dashboard (phase 1: super administrator, read-only). */
export default async function AdminAssistantPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const session = await auth();
  const user = session?.user;
  if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
    redirect({ href: "/login", locale });
    return;
  }
  const admin = await requireActiveAdmin(session);
  if (admin.role !== "SUPER_ADMIN") {
    redirect({ href: "/admin", locale });
    return;
  }

  const [t, tNav] = await Promise.all([getTranslations({ locale, namespace: "admin.assistant" }), getTranslations({ locale, namespace: "dashboard.nav" })]);
  const firstName = (user.name ?? "").trim().split(/\s+/)[0] ?? "";

  return (
    <DashboardShell navItems={await adminNavItems(tNav, user)} userName={user.name ?? ""}>
      {isAdminAssistantConfigured() ? (
        <AdminAssistantChat locale={locale === "en" ? "en" : "fr"} adminFirstName={firstName} />
      ) : (
        <p className="rounded-2xl border border-dashed border-neutral-300 bg-white p-10 text-center text-slate">{t("notConfigured")}</p>
      )}
    </DashboardShell>
  );
}
