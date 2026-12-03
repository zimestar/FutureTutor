import type { GoogleMarketingResult } from "@/services/googleMarketing";

type T = (key: string, values?: Record<string, string | number>) => string;

function pctChange(current: number, previous: number): number | null {
  if (!previous) return null;
  return Math.round(((current - previous) / previous) * 100);
}

function Change({ current, previous, t }: { current: number; previous: number; t: T }) {
  const pct = pctChange(current, previous);
  if (pct === null) return <span className="text-xs text-text-muted">{current ? t("delta.newThisPeriod") : t("delta.noChange")}</span>;
  const tone = pct > 0 ? "text-[#047857]" : pct < 0 ? "text-[#b91c1c]" : "text-text-muted";
  return <span className={`text-xs font-semibold ${tone}`}>{t("delta.vsPrevious", { pct: `${pct > 0 ? "+" : ""}${pct} %` })}</span>;
}

/** MARKETING2 — Google Analytics + Search Console block of /admin/marketing. */
export function GoogleMarketingSection({ result, t, locale }: { result: GoogleMarketingResult; t: T; locale: string }) {
  const nf = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA");
  const dec = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  if (result.status === "not_configured") {
    return (
      <section className="mt-8 rounded-2xl border border-dashed border-border bg-sky-50 p-6" aria-labelledby="google-title">
        <h2 id="google-title" className="text-lg font-bold text-navy">{t("google.title")}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-text-secondary">{t("google.description")}</p>
        <p className="mt-2 text-xs text-text-muted">{t("google.missing", { vars: result.missing.join(", ") })}</p>
      </section>
    );
  }
  const { analytics, search, analyticsError, searchError } = result.data;
  const tiles = analytics
    ? [
        { key: "visitors", m: analytics.activeUsers, tone: "border-t-blue" },
        { key: "newVisitors", m: analytics.newUsers, tone: "border-t-mint" },
        { key: "sessions", m: analytics.sessions, tone: "border-t-sun" },
        { key: "pageViews", m: analytics.pageViews, tone: "border-t-coral" },
      ]
    : [];
  const searchTiles = search
    ? [
        { key: "clicks", m: search.clicks, tone: "border-t-lilac" },
        { key: "impressions", m: search.impressions, tone: "border-t-sky" },
      ]
    : [];

  return (
    <section className="mt-8" aria-labelledby="google-live-title">
      <h2 id="google-live-title" className="text-xl font-bold text-navy">{t("google.liveTitle")}</h2>
      <p className="mt-1 text-sm text-text-secondary">{t("google.liveDescription")}</p>

      {analyticsError && <p className="mt-3 rounded-xl border border-[#fecaca] bg-[#fef2f2] p-3 text-sm text-[#b91c1c]">{t("google.analyticsError")}</p>}
      {searchError && <p className="mt-3 rounded-xl border border-[#fecaca] bg-[#fef2f2] p-3 text-sm text-[#b91c1c]">{t("google.searchError")}</p>}

      {(tiles.length > 0 || searchTiles.length > 0) && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[...tiles, ...searchTiles].map((tile) => (
            <div key={tile.key} className={`rounded-2xl border border-border border-t-[5px] bg-white p-5 ${tile.tone}`}>
              <p className="text-sm text-text-secondary">{t(`google.tiles.${tile.key}`)}</p>
              <p className="mt-1 text-3xl font-bold text-navy">{nf.format(Math.round(tile.m.current))}</p>
              <div className="mt-1"><Change current={tile.m.current} previous={tile.m.previous} t={t} /></div>
            </div>
          ))}
          {search && (
            <div className="rounded-2xl border border-border border-t-[5px] border-t-navy bg-white p-5">
              <p className="text-sm text-text-secondary">{t("google.tiles.position")}</p>
              <p className="mt-1 text-3xl font-bold text-navy">{search.position ? dec.format(search.position) : "—"}</p>
              <p className="mt-1 text-xs text-text-muted">{t("google.ctr", { pct: `${dec.format(search.ctr * 100)} %` })}</p>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {analytics && (
          <div className="rounded-2xl border border-border bg-white p-6">
            <h3 className="font-bold text-navy">{t("google.channels")}</h3>
            <ul className="mt-3 divide-y divide-border text-sm">
              {analytics.channels.length ? analytics.channels.map((c) => (
                <li key={c.channel} className="flex justify-between py-2"><span className="text-navy">{c.channel}</span><span className="font-semibold text-navy">{nf.format(c.sessions)}</span></li>
              )) : <li className="py-2 text-text-muted">{t("google.empty")}</li>}
            </ul>
            <h3 className="mt-6 font-bold text-navy">{t("google.topPages")}</h3>
            <ul className="mt-3 divide-y divide-border text-sm">
              {analytics.topPages.length ? analytics.topPages.map((p) => (
                <li key={p.path} className="flex justify-between gap-3 py-2"><span className="truncate font-mono text-xs text-navy">{p.path}</span><span className="shrink-0 font-semibold text-navy">{nf.format(p.views)}</span></li>
              )) : <li className="py-2 text-text-muted">{t("google.empty")}</li>}
            </ul>
            {analytics.cities.length > 0 && (
              <>
                <h3 className="mt-6 font-bold text-navy">{t("google.cities")}</h3>
                <p className="mt-2 text-sm text-text-secondary">{analytics.cities.map((c) => `${c.city} (${c.users})`).join(" · ")}</p>
              </>
            )}
          </div>
        )}
        {search && (
          <div className="rounded-2xl border border-border bg-white p-6">
            <h3 className="font-bold text-navy">{t("google.topQueries")}</h3>
            {search.topQueries.length ? (
              <div className="mt-3 overflow-x-auto"><table className="w-full text-left text-sm">
                <thead className="text-xs uppercase tracking-wide text-text-muted"><tr><th className="py-1">{t("google.query")}</th><th className="py-1 text-right">{t("google.tiles.clicks")}</th><th className="py-1 text-right">{t("google.tiles.impressions")}</th><th className="py-1 text-right">{t("google.pos")}</th></tr></thead>
                <tbody className="divide-y divide-border">
                  {search.topQueries.map((q) => (
                    <tr key={q.query}><td className="py-2 pr-3 text-navy [overflow-wrap:anywhere]">{q.query}</td><td className="py-2 text-right font-semibold text-navy">{q.clicks}</td><td className="py-2 text-right text-text-secondary">{nf.format(q.impressions)}</td><td className="py-2 text-right text-text-secondary">{dec.format(q.position)}</td></tr>
                  ))}
                </tbody>
              </table></div>
            ) : <p className="mt-3 text-sm text-text-muted">{t("google.emptySearch")}</p>}
            <p className="mt-4 text-xs text-text-muted">{t("google.searchLag")}</p>
          </div>
        )}
      </div>
    </section>
  );
}
