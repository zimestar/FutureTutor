import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect, Link } from "@/i18n/navigation";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Badge } from "@/components/ui/Badge";
import { adminNavItems } from "@/lib/adminNav";

/**
 * MOBILE-ADMIN1 — a candidate's document shown inside the app, with a way back.
 * Opening /api/documents/{id} directly took the whole screen in the installed app
 * (standalone PWA: no browser back button), so the review page links here instead:
 * the file is embedded under the usual app bar, with "back to the application" and
 * "open the file" (for zoom / download) above it. Access: the tutors/ layout already
 * requires ADMIN_TUTORS_READ, and /api/documents re-checks it for the file itself.
 */
export default async function AdminTutorDocumentPage({
  params,
}: {
  params: Promise<{ locale: string; id: string; documentId: string }>;
}) {
  const { locale, id, documentId } = await params;
  setRequestLocale(locale);

  const session = await auth();
  const user = session?.user;
  if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
    redirect({ href: "/login", locale });
    return;
  }

  const document = await db.tutorDocument.findFirst({
    where: { id: documentId, tutorProfileId: id },
    select: { id: true, type: true, status: true, mimeType: true, originalFileName: true, tutorProfile: { select: { user: { select: { name: true } } } } },
  });
  if (!document) notFound();

  const [t, tNav, tDocType, tDocStatus] = await Promise.all([
    getTranslations({ locale, namespace: "admin.tutorDetail" }),
    getTranslations({ locale, namespace: "dashboard.nav" }),
    getTranslations({ locale, namespace: "tutorDocuments.types" }),
    getTranslations({ locale, namespace: "tutorDocuments.status" }),
  ]);

  const fileUrl = `/api/documents/${document.id}`;
  const isImage = document.mimeType.startsWith("image/");

  return (
    <DashboardShell navItems={await adminNavItems(tNav, user)} userName={user.name ?? ""}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/admin/tutors/${id}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-white px-4 text-sm font-semibold text-navy hover:bg-neutral-50"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t("backToApplication")}
          </Link>
          <a
            href={fileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-blue px-4 text-sm font-semibold text-white hover:bg-blue-hover"
          >
            <ExternalLink className="size-4" aria-hidden="true" />
            {t("openFile")}
          </a>
        </div>

        <div className="min-w-0">
          <p className="text-sm text-slate">{document.tutorProfile.user.name}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-extrabold text-navy">{tDocType(document.type)}</h1>
            <Badge variant={document.status === "APPROVED" ? "mint" : "outline"}>{tDocStatus(document.status)}</Badge>
          </div>
          <p className="mt-1 text-sm text-slate [overflow-wrap:anywhere]">{document.originalFileName}</p>
        </div>

        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
          {isImage ? (
            // eslint-disable-next-line @next/next/no-img-element -- private, auth-gated file
            <img src={fileUrl} alt={document.originalFileName} className="mx-auto block h-auto max-w-full" />
          ) : (
            <iframe src={fileUrl} title={document.originalFileName} className="block h-[75dvh] w-full" />
          )}
        </div>
        {!isImage && <p className="text-xs text-slate">{t("documentViewerHint")}</p>}
      </div>
    </DashboardShell>
  );
}
