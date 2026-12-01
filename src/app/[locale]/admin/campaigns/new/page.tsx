import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PageHeader } from "@/components/ui/PageHeader";
import { adminNavItems } from "@/lib/adminNav";
import { emptyAudience } from "@/lib/campaigns/audience";
import { emptyVersion } from "@/lib/campaigns/content";
import { CampaignEditor } from "@/components/admin/campaigns/CampaignEditor";
import { loadEditorSupport } from "../editorData";

/** CAMPAIGNS1 — a new campaign, starting from an empty FR/EN draft. */
export default async function NewCampaignPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await auth();
  const user = session?.user;
  if (!user || user.role !== "SUPER_ADMIN") {
    redirect({ href: user ? "/admin" : "/login", locale });
    return;
  }
  const [t, tNav, support] = await Promise.all([
    getTranslations({ locale, namespace: "adminCampaigns" }),
    getTranslations({ locale, namespace: "dashboard.nav" }),
    loadEditorSupport(),
  ]);

  return (
    <DashboardShell navItems={await adminNavItems(tNav, user)} userName={user.name ?? ""}>
      <PageHeader title={t("editor.newTitle")} description={t("editor.newDescription")} />
      <CampaignEditor
        initial={{
          id: null,
          name: "",
          category: "newsletter",
          kind: "SERVICE",
          status: "DRAFT",
          audience: emptyAudience(),
          content: { fr: emptyVersion(), en: emptyVersion() },
          scheduledLocal: null,
        }}
        assets={support.assets}
        segments={support.segments}
        previewName={user.name?.split(/\s+/)[0] ?? null}
        minScheduleLocal={support.minScheduleLocal}
      />
    </DashboardShell>
  );
}
