import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Surface } from "@/components/ui/Surface";
import { EmailPreferencesForm } from "@/components/marketing/EmailPreferencesForm";
import { publicPageMetadata } from "@/lib/publicMetadata";
import { db } from "@/lib/db";
import { readPreferenceToken } from "@/lib/campaigns/preferenceToken.server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "emailPreferences" });
  return publicPageMetadata({ locale, path: "/email-preferences", title: t("title"), description: t("description"), index: false });
}

/** CAMPAIGNS1 — login-free email preferences, reached from the link in every campaign email. */
export default async function EmailPreferencesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { token } = await searchParams;
  const t = await getTranslations({ locale, namespace: "emailPreferences" });
  const parsed = readPreferenceToken(token);
  const user = parsed
    ? await db.user.findUnique({ where: { id: parsed.userId }, select: { email: true, marketingEmailOptInAt: true, marketingEmailOptOutAt: true } })
    : null;
  const masked = user ? user.email.replace(/^(.)[^@]*(@.*)$/, "$1•••$2") : "";

  return (
    <main id="main" className="bg-off-white py-16">
      <Container className="max-w-xl">
        <Surface padding="lg">
          <h1 className="text-2xl font-extrabold text-navy">{t("title")}</h1>
          {user && token ? (
            <>
              <p className="mt-2 text-sm leading-6 text-text-secondary">{t("intro", { email: masked })}</p>
              <EmailPreferencesForm token={token} initiallySubscribed={Boolean(user.marketingEmailOptInAt && !user.marketingEmailOptOutAt)} />
            </>
          ) : (
            <p role="alert" className="mt-3 text-sm font-semibold text-error">{t("invalidLink")}</p>
          )}
        </Surface>
      </Container>
    </main>
  );
}
