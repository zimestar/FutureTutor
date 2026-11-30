import { afterEach, describe, expect, it } from "vitest";
import { loadPostHogIfEligible, postHogAssetHost, sanitizePostHogEvent, shouldLoadPostHog, syncPostHogWithRoute } from "./vendors";

// ANALYTICS2 — PostHog stays inert without production hostname + key +
// consent, never records private routes, and never sends query strings.

const originalKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const PROD = "futuretutor.ca";

function installBrowser(hostname: string, consent: "granted" | "denied" | "undecided", extra: Record<string, unknown> = {}, policyVersion = "2026-11-30") {
  const store = new Map<string, string>();
  if (consent !== "undecided") store.set("futuretutor_consent_v1", JSON.stringify({ analytics: consent, policyVersion, decidedAt: new Date().toISOString() }));
  // @ts-expect-error — minimal test-only window stub.
  globalThis.window = { location: { hostname, pathname: "/fr", origin: `https://${hostname}` }, localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: () => {}, removeItem: () => {} }, ...extra };
  const appended: { id: string; src?: string }[] = [];
  globalThis.document = { getElementById: (id: string) => appended.find((e) => e.id === id) ?? null, createElement: () => ({ id: "" }), head: { appendChild: (el: { id: string }) => appended.push(el) } } as unknown as Document;
  return appended;
}

afterEach(() => {
  // @ts-expect-error — test-only cleanup.
  delete globalThis.window;
  // @ts-expect-error — test-only cleanup.
  delete globalThis.document;
  if (originalKey === undefined) delete process.env.NEXT_PUBLIC_POSTHOG_KEY;
  else process.env.NEXT_PUBLIC_POSTHOG_KEY = originalKey;
});

describe("ANALYTICS2 — PostHog gates", () => {
  it("loads only on the production host, with a key, after consent, on a public route", () => {
    process.env.NEXT_PUBLIC_POSTHOG_KEY = "phc_test_only";
    installBrowser("staging.futuretutor.ca", "granted");
    expect(shouldLoadPostHog()).toBe(false);
    installBrowser(PROD, "undecided");
    expect(shouldLoadPostHog()).toBe(false);
    installBrowser(PROD, "denied");
    expect(shouldLoadPostHog()).toBe(false);
    installBrowser(PROD, "granted", {}, "2026-08-30");
    expect(shouldLoadPostHog()).toBe(false); // consent given before PostHog was named in the policy
    installBrowser(PROD, "granted");
    expect(shouldLoadPostHog()).toBe(true);

    const onPrivate = installBrowser(PROD, "granted");
    loadPostHogIfEligible("/fr/dashboard");
    expect(onPrivate).toHaveLength(0);
    const onPublic = installBrowser(PROD, "granted");
    loadPostHogIfEligible("/fr/find-tutors");
    loadPostHogIfEligible("/fr/find-tutors");
    expect(onPublic).toHaveLength(1);
    expect(onPublic[0].src).toBe("https://us-assets.i.posthog.com/static/array.js");

    delete process.env.NEXT_PUBLIC_POSTHOG_KEY;
    installBrowser(PROD, "granted");
    expect(shouldLoadPostHog()).toBe(false);
  });

  it("maps the EU ingestion host to the EU asset host", () => {
    expect(postHogAssetHost("https://eu.i.posthog.com")).toBe("https://eu-assets.i.posthog.com");
  });
});

describe("ANALYTICS2 — event sanitizing", () => {
  const origin = "https://futuretutor.ca";
  it("drops every event fired from a private or auth route", () => {
    for (const path of ["/fr/dashboard", "/en/admin/marketing", "/fr/messages", "/fr/session/abc", "/fr/signup", "/en/login"]) {
      expect(sanitizePostHogEvent({ event: "$autocapture", properties: {} }, path, origin)).toBeNull();
    }
  });

  it("strips query strings from own URLs and reduces external referrers to their origin", () => {
    const out = sanitizePostHogEvent({ event: "$pageview", properties: { $current_url: "https://futuretutor.ca/fr/find-tutors?subject=math&promo=MERCI-AB12", $referrer: "https://www.google.com/search?q=tutor+edmonton", $initial_referrer: "$direct" } }, "/fr/find-tutors", origin);
    expect(out?.properties).toMatchObject({ $current_url: "https://futuretutor.ca/fr/find-tutors", $referrer: "https://www.google.com", $initial_referrer: "$direct" });
  });

  it("pauses session replay when the visitor navigates to a private route", () => {
    const calls: string[] = [];
    installBrowser(PROD, "granted", { posthog: { __loaded: true, capture: (e: string) => calls.push(`capture:${e}`), startSessionRecording: () => calls.push("start"), stopSessionRecording: () => calls.push("stop") } });
    syncPostHogWithRoute("/fr/tutors/jane-doe");
    syncPostHogWithRoute("/fr/dashboard");
    expect(calls).toEqual(["start", "capture:$pageview", "stop"]);
  });
});
