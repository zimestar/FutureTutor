import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const { parseBingDate, sumTraffic, aggregateQueries } = await import("./bingMarketing");
const { postHogApiHost, getPostHogMarketing } = await import("./posthogMarketing");
const { getBingMarketing } = await import("./bingMarketing");

const DAY = 86_400_000;
const now = Date.UTC(2026, 10, 30);
const wcf = (ms: number) => `/Date(${ms}-0800)/`;

describe("MARKETING3 — Bing parsing", () => {
  it("reads WCF dates", () => {
    expect(parseBingDate("/Date(1732924800000-0800)/")).toBe(1732924800000);
    expect(parseBingDate("garbage")).toBeNull();
  });

  it("splits daily traffic into the current and previous periods", () => {
    const rows = [
      { Date: wcf(now - 2 * DAY), Clicks: 3, Impressions: 40 },
      { Date: wcf(now - 10 * DAY), Clicks: 1, Impressions: 10 },
      { Date: wcf(now - 40 * DAY), Clicks: 5, Impressions: 50 },
      { Date: wcf(now - 90 * DAY), Clicks: 99, Impressions: 999 },
    ];
    expect(sumTraffic(rows, 30, now)).toEqual({ clicks: { current: 4, previous: 5 }, impressions: { current: 50, previous: 50 } });
  });

  it("aggregates queries of the period with an impression-weighted position", () => {
    const rows = [
      { Date: wcf(now - 3 * DAY), Query: "tutor edmonton", Clicks: 2, Impressions: 10, AvgImpressionPosition: 4 },
      { Date: wcf(now - 10 * DAY), Query: "tutor edmonton", Clicks: 1, Impressions: 30, AvgImpressionPosition: 8 },
      { Date: wcf(now - 5 * DAY), Query: "math help", Clicks: 0, Impressions: 20, AvgImpressionPosition: 20 },
      { Date: wcf(now - 60 * DAY), Query: "old query", Clicks: 50, Impressions: 50, AvgImpressionPosition: 1 },
    ];
    const out = aggregateQueries(rows, 30, now);
    expect(out.topQueries.map((q) => q.query)).toEqual(["tutor edmonton", "math help"]);
    expect(out.topQueries[0]).toMatchObject({ clicks: 3, impressions: 40, position: 7 });
    expect(out.position).toBe(11.3);
  });
});

describe("MARKETING3 — configuration", () => {
  it("derives the PostHog API host from the ingestion host", () => {
    expect(postHogApiHost("https://eu.i.posthog.com")).toBe("https://eu.posthog.com");
    expect(postHogApiHost(undefined)).toBe("https://us.posthog.com");
  });

  it("reports missing keys instead of calling anything", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const saved = { a: process.env.POSTHOG_PERSONAL_API_KEY, b: process.env.POSTHOG_PROJECT_ID, c: process.env.BING_WEBMASTER_API_KEY };
    delete process.env.POSTHOG_PERSONAL_API_KEY;
    delete process.env.POSTHOG_PROJECT_ID;
    delete process.env.BING_WEBMASTER_API_KEY;
    expect(await getPostHogMarketing()).toEqual({ status: "not_configured", missing: ["POSTHOG_PERSONAL_API_KEY", "POSTHOG_PROJECT_ID"] });
    expect(await getBingMarketing()).toEqual({ status: "not_configured", missing: ["BING_WEBMASTER_API_KEY"] });
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
    if (saved.a !== undefined) process.env.POSTHOG_PERSONAL_API_KEY = saved.a;
    if (saved.b !== undefined) process.env.POSTHOG_PROJECT_ID = saved.b;
    if (saved.c !== undefined) process.env.BING_WEBMASTER_API_KEY = saved.c;
  });
});
