import "server-only";
import { googleApiPost, readServiceAccountKey } from "@/lib/googleServiceAccount";

/**
 * MARKETING2 — website traffic (Google Analytics 4 Data API) and Google
 * search performance (Search Console API) for the marketing dashboard and
 * the admin assistant. Read-only, cached 10 minutes per period. Never
 * throws: returns a status the page can show ("not configured" / "error").
 *
 * Configuration (Railway): GOOGLE_SERVICE_ACCOUNT_JSON (secret, owner-set),
 * GOOGLE_ANALYTICS_PROPERTY_ID (e.g. 554174444),
 * GOOGLE_SEARCH_CONSOLE_SITE (e.g. sc-domain:futuretutor.ca).
 */

interface Metric {
  current: number;
  previous: number;
}

export interface GoogleMarketingData {
  analytics: {
    activeUsers: Metric;
    newUsers: Metric;
    sessions: Metric;
    pageViews: Metric;
    channels: { channel: string; sessions: number }[];
    topPages: { path: string; views: number }[];
    cities: { city: string; users: number }[];
  } | null;
  analyticsError: string | null;
  search: {
    clicks: Metric;
    impressions: Metric;
    ctr: number;
    position: number;
    topQueries: { query: string; clicks: number; impressions: number; position: number }[];
    topPages: { page: string; clicks: number; impressions: number }[];
  } | null;
  searchError: string | null;
}

export type GoogleMarketingResult = { status: "not_configured"; missing: string[] } | { status: "ok"; periodDays: number; data: GoogleMarketingData };

const cache = new Map<number, { at: number; value: GoogleMarketingResult }>();
const TTL_MS = 10 * 60_000;

type Ga4Response = { rows?: { dimensionValues?: { value: string }[]; metricValues: { value: string }[] }[] };
type GscResponse = { rows?: { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number }[] };

const num = (v: string | undefined) => Number(v ?? 0) || 0;
const isoDay = (d: Date) => d.toISOString().slice(0, 10);

async function loadAnalytics(propertyId: string, days: number): Promise<GoogleMarketingData["analytics"]> {
  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`;
  const ranges = [{ startDate: `${days}daysAgo`, endDate: "today" }, { startDate: `${days * 2}daysAgo`, endDate: `${days + 1}daysAgo` }];
  const [totals, channels, pages, cities] = await Promise.all([
    googleApiPost<Ga4Response>(url, { dateRanges: ranges, metrics: [{ name: "activeUsers" }, { name: "newUsers" }, { name: "sessions" }, { name: "screenPageViews" }] }),
    googleApiPost<Ga4Response>(url, { dateRanges: [ranges[0]], dimensions: [{ name: "sessionDefaultChannelGroup" }], metrics: [{ name: "sessions" }], orderBys: [{ metric: { metricName: "sessions" }, desc: true }], limit: 8 }),
    googleApiPost<Ga4Response>(url, { dateRanges: [ranges[0]], dimensions: [{ name: "pagePath" }], metrics: [{ name: "screenPageViews" }], orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }], limit: 8 }),
    googleApiPost<Ga4Response>(url, { dateRanges: [ranges[0]], dimensions: [{ name: "city" }], metrics: [{ name: "activeUsers" }], orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }], limit: 8 }),
  ]);
  // With two date ranges GA4 adds a "dateRange" dimension: date_range_0 = current, date_range_1 = previous.
  const byRange = (index: number) => totals.rows?.find((r) => r.dimensionValues?.[0]?.value === `date_range_${index}`)?.metricValues ?? [];
  const cur = byRange(0);
  const prev = byRange(1);
  const metric = (i: number): Metric => ({ current: num(cur[i]?.value), previous: num(prev[i]?.value) });
  return {
    activeUsers: metric(0),
    newUsers: metric(1),
    sessions: metric(2),
    pageViews: metric(3),
    channels: (channels.rows ?? []).map((r) => ({ channel: r.dimensionValues?.[0]?.value ?? "", sessions: num(r.metricValues[0]?.value) })),
    topPages: (pages.rows ?? []).map((r) => ({ path: r.dimensionValues?.[0]?.value ?? "", views: num(r.metricValues[0]?.value) })),
    cities: (cities.rows ?? []).filter((r) => r.dimensionValues?.[0]?.value && r.dimensionValues[0].value !== "(not set)" && !/^[0-9]+$/.test(r.dimensionValues[0].value)).map((r) => ({ city: r.dimensionValues?.[0]?.value ?? "", users: num(r.metricValues[0]?.value) })),
  };
}

async function loadSearch(site: string, days: number, now: Date): Promise<GoogleMarketingData["search"]> {
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`;
  const DAY = 24 * 3600_000;
  // Search Console data lags ~2–3 days; shift both windows accordingly.
  const end = new Date(now.getTime() - 2 * DAY);
  const start = new Date(end.getTime() - (days - 1) * DAY);
  const prevEnd = new Date(start.getTime() - DAY);
  const prevStart = new Date(prevEnd.getTime() - (days - 1) * DAY);
  const [cur, prev, queries, pages] = await Promise.all([
    googleApiPost<GscResponse>(url, { startDate: isoDay(start), endDate: isoDay(end) }),
    googleApiPost<GscResponse>(url, { startDate: isoDay(prevStart), endDate: isoDay(prevEnd) }),
    googleApiPost<GscResponse>(url, { startDate: isoDay(start), endDate: isoDay(end), dimensions: ["query"], rowLimit: 10 }),
    googleApiPost<GscResponse>(url, { startDate: isoDay(start), endDate: isoDay(end), dimensions: ["page"], rowLimit: 8 }),
  ]);
  const c = cur.rows?.[0];
  const p = prev.rows?.[0];
  return {
    clicks: { current: c?.clicks ?? 0, previous: p?.clicks ?? 0 },
    impressions: { current: c?.impressions ?? 0, previous: p?.impressions ?? 0 },
    ctr: c?.ctr ?? 0,
    position: c?.position ?? 0,
    topQueries: (queries.rows ?? []).map((r) => ({ query: r.keys?.[0] ?? "", clicks: r.clicks, impressions: r.impressions, position: Math.round(r.position * 10) / 10 })),
    topPages: (pages.rows ?? []).map((r) => ({ page: (r.keys?.[0] ?? "").replace(/^https?:\/\/[^/]+/, "") || "/", clicks: r.clicks, impressions: r.impressions })),
  };
}

export async function getGoogleMarketing(params: { periodDays?: number; now?: Date } = {}): Promise<GoogleMarketingResult> {
  const days = params.periodDays ?? 30;
  const propertyId = process.env.GOOGLE_ANALYTICS_PROPERTY_ID?.trim();
  const site = process.env.GOOGLE_SEARCH_CONSOLE_SITE?.trim();
  const missing = [!readServiceAccountKey() && "GOOGLE_SERVICE_ACCOUNT_JSON", !propertyId && "GOOGLE_ANALYTICS_PROPERTY_ID", !site && "GOOGLE_SEARCH_CONSOLE_SITE"].filter((v): v is string => Boolean(v));
  if (missing.includes("GOOGLE_SERVICE_ACCOUNT_JSON") || (!propertyId && !site)) return { status: "not_configured", missing };

  const hit = cache.get(days);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.value;

  const now = params.now ?? new Date();
  const message = (error: unknown) => (error instanceof Error ? error.message : String(error));
  const [analytics, search] = await Promise.allSettled([propertyId ? loadAnalytics(propertyId, days) : Promise.resolve(null), site ? loadSearch(site, days, now) : Promise.resolve(null)]);
  if (analytics.status === "rejected") console.error("[google-marketing] analytics", message(analytics.reason));
  if (search.status === "rejected") console.error("[google-marketing] search console", message(search.reason));
  const value: GoogleMarketingResult = {
    status: "ok",
    periodDays: days,
    data: {
      analytics: analytics.status === "fulfilled" ? analytics.value : null,
      analyticsError: analytics.status === "rejected" ? message(analytics.reason) : propertyId ? null : "GOOGLE_ANALYTICS_PROPERTY_ID missing",
      search: search.status === "fulfilled" ? search.value : null,
      searchError: search.status === "rejected" ? message(search.reason) : site ? null : "GOOGLE_SEARCH_CONSOLE_SITE missing",
    },
  };
  // Cache only full successes, so a fixed configuration shows up right away.
  if (value.data.analytics && value.data.search) cache.set(days, { at: Date.now(), value });
  return value;
}
