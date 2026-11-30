import "server-only";

/**
 * MARKETING3 — Bing search performance (Bing Webmaster Tools API) for the
 * marketing dashboard and the admin assistant. Read-only, cached 10 minutes
 * per period, never throws. Bing also feeds ChatGPT search and Copilot.
 *
 * Configuration (Railway): BING_WEBMASTER_API_KEY (secret, owner-set),
 * BING_SITE_URL (defaults to https://futuretutor.ca/).
 */

interface Metric {
  current: number;
  previous: number;
}

export interface BingMarketingData {
  clicks: Metric;
  impressions: Metric;
  position: number;
  pagesInIndex: number | null;
  topQueries: { query: string; clicks: number; impressions: number; position: number }[];
}

export type BingMarketingResult =
  | { status: "not_configured"; missing: string[] }
  | { status: "ok"; periodDays: number; data: BingMarketingData }
  | { status: "error"; periodDays: number; error: string };

const API = "https://ssl.bing.com/webmaster/api.svc/json";
const DEFAULT_SITE = "https://futuretutor.ca/";
const cache = new Map<number, { at: number; value: BingMarketingResult }>();
const TTL_MS = 10 * 60_000;
const DAY_MS = 86_400_000;

type TrafficRow = { Date: string; Clicks: number; Impressions: number };
type QueryRow = { Date: string; Query: string; Clicks: number; Impressions: number; AvgImpressionPosition: number };
type CrawlRow = { Date: string; InIndex: number };

/** Bing returns WCF dates: "/Date(1732924800000-0800)/". Exported for tests. */
export function parseBingDate(value: string): number | null {
  const match = /\/Date\((-?\d+)/.exec(value ?? "");
  return match ? Number(match[1]) : null;
}

/** Sums daily traffic into the current and previous windows. Exported for tests. */
export function sumTraffic(rows: TrafficRow[], days: number, nowMs: number): { clicks: Metric; impressions: Metric } {
  const start = nowMs - days * DAY_MS;
  const previousStart = nowMs - 2 * days * DAY_MS;
  const out = { clicks: { current: 0, previous: 0 }, impressions: { current: 0, previous: 0 } };
  for (const row of rows) {
    const at = parseBingDate(row.Date);
    if (at === null || at < previousStart) continue;
    const bucket = at >= start ? "current" : "previous";
    out.clicks[bucket] += row.Clicks || 0;
    out.impressions[bucket] += row.Impressions || 0;
  }
  return out;
}

/** Aggregates per-query rows of the period; position weighted by impressions. Exported for tests. */
export function aggregateQueries(rows: QueryRow[], days: number, nowMs: number): { topQueries: BingMarketingData["topQueries"]; position: number } {
  const start = nowMs - days * DAY_MS;
  const byQuery = new Map<string, { clicks: number; impressions: number; weighted: number; weight: number }>();
  for (const row of rows) {
    const at = parseBingDate(row.Date);
    if (at === null || at < start || !row.Query) continue;
    const entry = byQuery.get(row.Query) ?? { clicks: 0, impressions: 0, weighted: 0, weight: 0 };
    entry.clicks += row.Clicks || 0;
    entry.impressions += row.Impressions || 0;
    if (row.AvgImpressionPosition > 0 && row.Impressions > 0) {
      entry.weighted += row.AvgImpressionPosition * row.Impressions;
      entry.weight += row.Impressions;
    }
    byQuery.set(row.Query, entry);
  }
  let weighted = 0;
  let weight = 0;
  const topQueries = [...byQuery.entries()]
    .map(([query, e]) => {
      weighted += e.weighted;
      weight += e.weight;
      return { query, clicks: e.clicks, impressions: e.impressions, position: e.weight ? Math.round((e.weighted / e.weight) * 10) / 10 : 0 };
    })
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
    .slice(0, 10);
  return { topQueries, position: weight ? Math.round((weighted / weight) * 10) / 10 : 0 };
}

async function bingGet<T>(method: string, site: string, apiKey: string): Promise<T[]> {
  const url = `${API}/${method}?siteUrl=${encodeURIComponent(site)}&apikey=${encodeURIComponent(apiKey)}`;
  const response = await fetch(url, { headers: { Accept: "application/json" }, cache: "no-store", signal: AbortSignal.timeout(15_000) });
  // Never echo the URL (it carries the key) in an error.
  if (!response.ok) throw new Error(`Bing ${method} HTTP ${response.status}`);
  const body = (await response.json()) as { d?: T[] | null };
  return body.d ?? [];
}

export async function getBingMarketing(params: { periodDays?: number; now?: Date } = {}): Promise<BingMarketingResult> {
  const days = params.periodDays ?? 30;
  const apiKey = process.env.BING_WEBMASTER_API_KEY?.trim();
  if (!apiKey) return { status: "not_configured", missing: ["BING_WEBMASTER_API_KEY"] };
  const site = process.env.BING_SITE_URL?.trim() || DEFAULT_SITE;

  const hit = cache.get(days);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.value;

  const nowMs = (params.now ?? new Date()).getTime();
  try {
    const [traffic, queries, crawl] = await Promise.all([
      bingGet<TrafficRow>("GetRankAndTrafficStats", site, apiKey),
      bingGet<QueryRow>("GetQueryStats", site, apiKey),
      bingGet<CrawlRow>("GetCrawlStats", site, apiKey).catch(() => [] as CrawlRow[]),
    ]);
    const totals = sumTraffic(traffic, days, nowMs);
    const { topQueries, position } = aggregateQueries(queries, days, nowMs);
    const latestCrawl = [...crawl].sort((a, b) => (parseBingDate(b.Date) ?? 0) - (parseBingDate(a.Date) ?? 0))[0];
    const value: BingMarketingResult = { status: "ok", periodDays: days, data: { ...totals, position, topQueries, pagesInIndex: latestCrawl ? latestCrawl.InIndex : null } };
    cache.set(days, { at: Date.now(), value });
    return value;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[bing-marketing]", message);
    return { status: "error", periodDays: days, error: message };
  }
}
