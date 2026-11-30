import { hasAnalyticsConsent, hasAnalyticsConsentForPolicy } from "./consent";
import { isProductionAnalyticsEnvironment } from "./environment";
import { isAnalyticsEligiblePath } from "./routePolicy";

/**
 * DATA-1 — the one and only place a vendor script may be injected.
 * NEXT_PUBLIC_GTM_ID is unset in every environment today (no Google Tag
 * Manager container has been created yet — see
 * docs/analytics/DATA-1-ANALYTICS-FOUNDATION.md's human-checkpoint
 * section), so `shouldLoadGtm()` always returns false right now and this
 * module is fully inert in production. It is written and tested now so
 * the only remaining step, once a real container exists, is setting the
 * env var — no code change.
 *
 * GTM is the sole vendor entry point: if GTM is adopted, it owns loading
 * GA4 as a tag inside its own container, so this file must never also
 * inject a separate gtag.js/GA4 script directly — one ownership path
 * only (this mission's own Phase 20 requirement).
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const GTM_SCRIPT_ELEMENT_ID = "futuretutor-gtm-script";

export function shouldLoadGtm(): boolean {
  if (!isProductionAnalyticsEnvironment()) return false;
  if (!process.env.NEXT_PUBLIC_GTM_ID) return false;
  return hasAnalyticsConsent();
}

/**
 * Injects the GTM script exactly once (guarded by a stable element id —
 * safe to call repeatedly, e.g. from a consent-change subscriber). No-op
 * whenever shouldLoadGtm() is false, which today is unconditionally the
 * case (no NEXT_PUBLIC_GTM_ID configured anywhere yet).
 */
export function loadGtmIfEligible(): void {
  if (!shouldLoadGtm()) return;
  if (document.getElementById(GTM_SCRIPT_ELEMENT_ID)) return;

  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.id = GTM_SCRIPT_ELEMENT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId!)}`;
  document.head.appendChild(script);
}

/**
 * DATA-1 consent-activation follow-up fix — the loader's mount/pathname-change entry
 * point. `loadGtmIfEligible()` itself enforces hostname + GTM ID + consent,
 * but deliberately never route eligibility (see that function's own call
 * sites for why — DIAG1 found and proved this). This wrapper is what makes
 * it safe to call on every mount/pathname change: it re-derives the route
 * guarantee explicitly rather than relying on a caller's own render guard,
 * so a visitor whose consent was already GRANTED on a prior visit gets GTM
 * loaded on this fresh page load too, without the loader ever executing on
 * an analytics-ineligible route.
 */
export function loadGtmIfConsentAlreadyGranted(pathname: string): void {
  if (!isAnalyticsEligiblePath(pathname)) return;
  if (!hasAnalyticsConsent()) return;
  loadGtmIfEligible();
}

/**
 * Pushes one allowlisted analytics payload to the dataLayer. Never called
 * directly by UI code — only from track.ts, after the PII/route/consent
 * checks there have already passed. No-op if GTM hasn't been (and, today,
 * can never be) loaded.
 */
export function pushToDataLayer(payload: Record<string, unknown>): void {
  if (typeof window === "undefined" || !window.dataLayer) return;
  window.dataLayer.push(payload);
}

/**
 * Best-effort cleanup called on consent revocation. Honest about its real
 * limits: once GTM's script has executed in this document, its own
 * internal listeners/closures/global state cannot be reliably torn down
 * from outside — there is no supported "unload GTM" API, in this codebase
 * or anywhere else. This function does two things that ARE fully within
 * this page's control:
 *
 * 1. Removes the injected <script> element, so it cannot be mistaken for
 *    still being "the source of truth" and cannot re-execute.
 * 2. Empties (not deletes) window.dataLayer, so no stale queued payload
 *    is still sitting there — array identity is preserved in case GTM's
 *    own runtime holds a reference to it, only its contents are cleared.
 *
 * track.ts's own consent check is what actually guarantees no *further*
 * application event is emitted after revocation — this function is a
 * courtesy cleanup on top of that guarantee, not a substitute for it. It
 * cannot and does not claim to stop GTM's already-running in-memory code,
 * clear cookies Google's own scripts already set, or retroactively affect
 * any request already sent before revocation.
 */
export function unloadGtm(): void {
  if (typeof document !== "undefined") {
    document.getElementById(GTM_SCRIPT_ELEMENT_ID)?.remove();
  }
  if (typeof window !== "undefined" && window.dataLayer) {
    window.dataLayer.length = 0;
  }
}

/* ------------------------------------------------------------------------
 * ANALYTICS2 — PostHog (product analytics: funnels, click heatmaps, session
 * replay). Same three gates as GTM: production hostname, a configured
 * project key (NEXT_PUBLIC_POSTHOG_KEY, public by design), and analytics
 * consent. On top of that, every event is dropped unless it comes from an
 * analytics-eligible public route, the URL is reduced to origin + path
 * (no query string: promo / referral codes and search filters never
 * leave the page), session replay masks every input and only records on
 * public routes, and visitors stay anonymous (no identify() anywhere).
 * ---------------------------------------------------------------------- */

type PostHogEvent = { event?: string; properties?: Record<string, unknown> } | null;
interface PostHogClient {
  __loaded?: boolean;
  init: (key: string, config: Record<string, unknown>) => void;
  capture: (event: string, properties?: Record<string, unknown>) => void;
  startSessionRecording: () => void;
  stopSessionRecording: () => void;
  opt_out_capturing: () => void;
  reset: () => void;
}

declare global {
  interface Window {
    posthog?: PostHogClient;
  }
}

const POSTHOG_SCRIPT_ELEMENT_ID = "futuretutor-posthog-script";
const DEFAULT_POSTHOG_HOST = "https://us.i.posthog.com";
/** The Cookie Policy version that first names PostHog; older consents are asked again. */
export const POSTHOG_MIN_POLICY_VERSION = "2026-11-30";

export function isPostHogConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_POSTHOG_KEY);
}

export function postHogHost(): string {
  return (process.env.NEXT_PUBLIC_POSTHOG_HOST || DEFAULT_POSTHOG_HOST).replace(/\/$/, "");
}

/** The static-asset host that serves array.js for a given ingestion host. */
export function postHogAssetHost(apiHost: string): string {
  return apiHost.replace("://us.i.posthog.com", "://us-assets.i.posthog.com").replace("://eu.i.posthog.com", "://eu-assets.i.posthog.com");
}

export function shouldLoadPostHog(): boolean {
  if (!isProductionAnalyticsEnvironment()) return false;
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return false;
  return hasAnalyticsConsentForPolicy(POSTHOG_MIN_POLICY_VERSION);
}

/** Drops events from private routes and strips query strings / referrer paths. Exported for tests. */
export function sanitizePostHogEvent(event: PostHogEvent, pathname: string, origin: string): PostHogEvent {
  if (!event) return null;
  if (!isAnalyticsEligiblePath(pathname)) return null;
  const properties = { ...(event.properties ?? {}) };
  for (const key of ["$current_url", "$referrer", "$initial_current_url", "$initial_referrer"]) {
    const value = properties[key];
    if (typeof value === "string" && value.startsWith("http")) {
      try {
        const url = new URL(value);
        properties[key] = url.origin === origin ? `${url.origin}${url.pathname}` : url.origin;
      } catch {
        delete properties[key];
      }
    }
  }
  return { ...event, properties };
}

export function loadPostHogIfEligible(pathname: string): void {
  if (!isAnalyticsEligiblePath(pathname)) return;
  if (!shouldLoadPostHog()) return;
  if (document.getElementById(POSTHOG_SCRIPT_ELEMENT_ID)) return;

  const apiHost = postHogHost();
  const script = document.createElement("script");
  script.id = POSTHOG_SCRIPT_ELEMENT_ID;
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = `${postHogAssetHost(apiHost)}/static/array.js`;
  script.onload = () => {
    const posthog = window.posthog;
    if (!posthog || posthog.__loaded || !hasAnalyticsConsentForPolicy(POSTHOG_MIN_POLICY_VERSION)) return;
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
      api_host: apiHost,
      person_profiles: "identified_only",
      capture_pageview: false,
      capture_pageleave: true,
      autocapture: true,
      respect_dnt: true,
      disable_surveys: true,
      session_recording: { maskAllInputs: true, maskTextSelector: "[data-analytics-mask]" },
      before_send: (event: PostHogEvent) => sanitizePostHogEvent(event, window.location.pathname, window.location.origin),
    });
    capturePostHogPageView(window.location.pathname);
  };
  document.head.appendChild(script);
}

/** Called on every client-side route change: pageview on public routes, replay paused on private ones. */
export function syncPostHogWithRoute(pathname: string): void {
  const posthog = typeof window === "undefined" ? undefined : window.posthog;
  if (!posthog?.__loaded) return;
  if (!isAnalyticsEligiblePath(pathname) || !hasAnalyticsConsentForPolicy(POSTHOG_MIN_POLICY_VERSION)) {
    posthog.stopSessionRecording();
    return;
  }
  posthog.startSessionRecording();
  capturePostHogPageView(pathname);
}

function capturePostHogPageView(pathname: string): void {
  if (!isAnalyticsEligiblePath(pathname)) return;
  window.posthog?.capture("$pageview");
}

/** Mirrors an allowlisted trackEvent() payload (already PII/route/consent-checked in track.ts). */
export function mirrorAnalyticsEvent(event: string, properties: Record<string, unknown>): void {
  const posthog = typeof window === "undefined" ? undefined : window.posthog;
  if (!posthog?.__loaded) return;
  posthog.capture(event, properties);
}

/** Consent revoked: stop capture and replay, forget the anonymous id, remove the script. */
export function unloadPostHog(): void {
  if (typeof window !== "undefined" && window.posthog?.__loaded) {
    window.posthog.stopSessionRecording();
    window.posthog.opt_out_capturing();
    window.posthog.reset();
  }
  if (typeof document !== "undefined") {
    document.getElementById(POSTHOG_SCRIPT_ELEMENT_ID)?.remove();
  }
}
