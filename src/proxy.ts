import createMiddleware from "next-intl/middleware";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { routing } from "@/i18n/routing";
import { canAccessSection, homePathForRole } from "@/lib/authorization";
import { canonicalWwwRedirectForHost } from "@/lib/canonicalHost";
import { SIGNUP_SOURCE_COOKIE, SIGNUP_SOURCE_MAX_AGE_SECONDS, serializeSignupSource, signupSourceFromLanding } from "@/lib/signupAttribution";

const intlMiddleware = createMiddleware(routing);
const locales: readonly string[] = routing.locales;

function startsWithSegment(pathname: string, root: string): boolean {
  return pathname === root || pathname.startsWith(`${root}/`);
}

function protectedSection(pathname: string): "dashboard" | "tutor" | "admin" | null {
  // Segment-boundary matches only — a naive `startsWith("/tutor")` would
  // also match the public `/tutors/[slug]` profile route (plural) and
  // wrongly gate it as the protected tutor-dashboard section.
  if (startsWithSegment(pathname, "/dashboard")) return "dashboard";
  if (startsWithSegment(pathname, "/tutor")) return "tutor";
  // Invitation activation is intentionally public; the raw single-use token
  // is its authorization boundary until the new Admin account exists.
  if (startsWithSegment(pathname, "/admin/setup")) return null;
  if (startsWithSegment(pathname, "/admin")) return "admin";
  return null;
}

// `proxy.ts` always runs on the Node.js runtime in Next.js 16 (unlike the
// old `middleware.ts`/Edge convention), so it's safe to pull in the full,
// Prisma-backed auth config here — no edge/node split needed.
export const proxy = auth((req) => {
  // SEO-INFRA-WWW1-FIX1 — req.nextUrl.hostname is always "localhost" in
  // this deployment (Railway's edge does not forward an absolute URL
  // Next.js trusts); the `host` header is the confirmed-reliable source
  // for the real public hostname. See canonicalHost.ts for the evidence.
  const wwwRedirect = canonicalWwwRedirectForHost(req.headers.get("host"), req.nextUrl.pathname, req.nextUrl.search);
  if (wwwRedirect) {
    return NextResponse.redirect(wwwRedirect, 308);
  }

  const { pathname } = req.nextUrl;
  const segments = pathname.split("/").filter(Boolean);
  const maybeLocale = segments[0];

  if (locales.includes(maybeLocale)) {
    const locale = maybeLocale;
    const rest = `/${segments.slice(1).join("/")}`;
    const section = protectedSection(rest);

    if (section) {
      const user = req.auth?.user;
      if (!user) {
        return NextResponse.redirect(new URL(`/${locale}/login`, req.url));
      }
      if (!canAccessSection(user.role, section)) {
        return NextResponse.redirect(
          new URL(`/${locale}${homePathForRole(user.role)}`, req.url)
        );
      }
    }
  }

  const response = intlMiddleware(req);

  // SIGNUP-SOURCE1 — remember the first tracked link (utm_*) a visitor came
  // from, so a later signup can record its source. First touch wins.
  if (req.nextUrl.searchParams.has("utm_source") && !req.cookies.has(SIGNUP_SOURCE_COOKIE)) {
    const source = signupSourceFromLanding(req.nextUrl.searchParams, pathname);
    if (source) {
      response.cookies.set(SIGNUP_SOURCE_COOKIE, serializeSignupSource(source), {
        maxAge: SIGNUP_SOURCE_MAX_AGE_SECONDS,
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
      });
    }
  }

  return response;
});

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
