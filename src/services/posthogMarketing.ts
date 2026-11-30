import "server-only";

/**
 * MARKETING3 — product analytics from PostHog (public pages only, consented
 * visitors only — see src/lib/analytics/vendors.ts) for the marketing
 * dashboard and the admin assistant: the family funnel, recorded sessions,
 * most-clicked elements and key call-to-action counts. Read-only, cached
 * 10 minutes per period, never throws.
 *
 * Configuration (Railway): POSTHOG_PERSONAL_API_KEY (secret, owner-set,
 * read-only scopes), POSTHOG_PROJECT_ID (e.g. 374848),
 * NEXT_PUBLIC_POSTHOG_HOST (ingestion host; the API host is derived).
 */

export interface PostHogMarketingData {
  funnel: { step: string; count: number }[];
  visitors: number;
  sessions: number;
  recordedSessions: number | null;
  topClicks: { text: string; clicks: number }[];
  ctas: { event: string; count: number }[];
  projectUrl: string;
}

export type PostHogMarketingResult =
  | { status: "not_configured"; missing: string[] }
  | { status: "ok"; periodDays: number; data: PostHogMarketingData }
  | { status: "error"; periodDays: number; error: string };

const cache = new Map<number, { at: number; value: PostHogMarketingResult }>();
const TTL_MS = 10 * 60_000;

/** The private API lives on the app host, not the ingestion host. Exported for tests. */
export function postHogApiHost(ingestionHost: string | undefined): string {
  const host = (ingestionHost || "https://us.i.posthog.com").replace(/\/$/, "");
  return host.replace("://eu.i.posthog.com", "://eu.posthog.com").replace("://us.i.posthog.com", "://us.posthog.com");
}

export const FUNNEL_STEPS = [
  { key: "home", event: "$pageview", pathname: { operator: "regex", value: "^/(fr|en)/?$" } },
  { key: "search", event: "$pageview", pathname: { operator: "icontains", value: "/find-tutors" } },
  { key: "profile", event: "$pageview", pathname: { operator: "icontains", value: "/tutors/" } },
  { key: "signup", event: "signup_started", pathname: null },
] as const;

const CTA_EVENTS = ["find_tutor_cta_clicked", "become_tutor_cta_clicked", "search_started", "signup_started"] as const;

async function query<T>(apiHost: string, projectId: string, apiKey: string, body: Record<string, unknown>): Promise<T> {
  const response = await fetch(`${apiHost}/api/projects/${encodeURIComponent(projectId)}/query/`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: body }),
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`PostHog query HTTP ${response.status}`);
  return (await response.json()) as T;
}

type HogQLResult = { results?: unknown[][] };
type FunnelResult = { results?: { count?: number; order?: number }[] };

export async function getPostHogMarketing(params: { periodDays?: number } = {}): Promise<PostHogMarketingResult> {
  const days = params.periodDays ?? 30;
  const apiKey = process.env.POSTHOG_PERSONAL_API_KEY?.trim();
  const projectId = process.env.POSTHOG_PROJECT_ID?.trim();
  const missing = [!apiKey && "POSTHOG_PERSONAL_API_KEY", !projectId && "POSTHOG_PROJECT_ID"].filter((v): v is string => Boolean(v));
  if (missing.length) return { status: "not_configured", missing };

  const hit = cache.get(days);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.value;

  const apiHost = postHogApiHost(process.env.NEXT_PUBLIC_POSTHOG_HOST);
  const since = `now() - toIntervalDay(${Math.max(1, Math.floor(days))})`;
  const run = <T,>(body: Record<string, unknown>) => query<T>(apiHost, projectId!, apiKey!, body);
  const hogql = (sql: string) => run<HogQLResult>({ kind: "HogQLQuery", query: sql });

  try {
    const [funnel, totals, clicks, ctas, recordings] = await Promise.all([
      run<FunnelResult>({
        kind: "FunnelsQuery",
        series: FUNNEL_STEPS.map((step) => ({
          kind: "EventsNode",
          event: step.event,
          ...(step.pathname ? { properties: [{ key: "$pathname", type: "event", operator: step.pathname.operator, value: step.pathname.value }] } : {}),
        })),
        funnelsFilter: { funnelWindowInterval: 14, funnelWindowIntervalUnit: "day", funnelOrderType: "ordered" },
        dateRange: { date_from: `-${days}d` },
      }),
      hogql(`SELECT count(DISTINCT person_id), count(DISTINCT properties.$session_id) FROM events WHERE timestamp >= ${since} AND event = '$pageview'`),
      hogql(`SELECT properties.$el_text AS label, count() AS c FROM events WHERE timestamp >= ${since} AND event = '$autocapture' AND properties.$event_type = 'click' AND label IS NOT NULL AND label != '' GROUP BY label ORDER BY c DESC LIMIT 8`),
      hogql(`SELECT event, count() FROM events WHERE timestamp >= ${since} AND event IN (${CTA_EVENTS.map((e) => `'${e}'`).join(", ")}) GROUP BY event`),
      hogql(`SELECT count(DISTINCT session_id) FROM session_replay_events WHERE min_first_timestamp >= ${since}`).catch(() => null),
    ]);
    const steps = [...(funnel.results ?? [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    const ctaCounts = new Map((ctas.results ?? []).map((row) => [String(row[0]), Number(row[1]) || 0]));
    const value: PostHogMarketingResult = {
      status: "ok",
      periodDays: days,
      data: {
        funnel: FUNNEL_STEPS.map((step, i) => ({ step: step.key, count: Number(steps[i]?.count ?? 0) || 0 })),
        visitors: Number(totals.results?.[0]?.[0] ?? 0) || 0,
        sessions: Number(totals.results?.[0]?.[1] ?? 0) || 0,
        recordedSessions: recordings ? Number(recordings.results?.[0]?.[0] ?? 0) || 0 : null,
        topClicks: (clicks.results ?? []).map((row) => ({ text: String(row[0]).slice(0, 80), clicks: Number(row[1]) || 0 })),
        ctas: CTA_EVENTS.map((event) => ({ event, count: ctaCounts.get(event) ?? 0 })),
        projectUrl: `${apiHost}/project/${projectId}`,
      },
    };
    cache.set(days, { at: Date.now(), value });
    return value;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[posthog-marketing]", message);
    return { status: "error", periodDays: days, error: message };
  }
}
