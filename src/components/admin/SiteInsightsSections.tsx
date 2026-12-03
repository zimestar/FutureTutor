import type { BingMarketingResult } from "@/services/bingMarketing";
import type { PostHogMarketingResult } from "@/services/posthogMarketing";

type T = (key: string, values?: Record<string, string | number>) => string;

function Pending({ id, title, description, missing, t }: { id: string; title: string; description: string; missing: string[]; t: T }) {
  return (
    <section className="mt-8 rounded-2xl border border-dashed border-border bg-sky-50 p-6" aria-labelledby={id}>
      <h2 id={id} className="text-lg font-bold text-navy">{title}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-text-secondary">{description}</p>
      <p className="mt-2 text-xs text-text-muted">{t("google.missing", { vars: missing.join(", ") })}</p>
    </section>
  );
}

function ErrorNote({ text }: { text: string }) {
  return <p className="mt-3 rounded-xl border border-[#fecaca] bg-[#fef2f2] p-3 text-sm text-[#b91c1c]">{text}</p>;
}

/** MARKETING3 — PostHog block: family funnel, sessions, recordings, most-clicked elements. */
export function PostHogMarketingSection({ result, t, locale }: { result: PostHogMarketingResult; t: T; locale: string }) {
  const nf = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA");
  if (result.status === "not_configured") return <Pending id="posthog-title" title={t("posthog.title")} description={t("posthog.pending")} missing={result.missing} t={t} />;

  return (
    <section className="mt-8" aria-labelledby="posthog-title">
      <h2 id="posthog-title" className="text-xl font-bold text-navy">{t("posthog.title")}</h2>
      <p className="mt-1 text-sm text-text-secondary">{t("posthog.description")}</p>
      {result.status === "error" ? <ErrorNote text={t("posthog.error")} /> : (() => {
        const d = result.data;
        const top = Math.max(1, d.funnel[0]?.count ?? 0);
        return (
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-2xl border border-border bg-white p-6">
              <h3 className="font-bold text-navy">{t("posthog.funnelTitle")}</h3>
              <ol className="mt-4 space-y-3">
                {d.funnel.map((step, i) => {
                  const prev = i === 0 ? null : d.funnel[i - 1].count;
                  const rate = prev ? Math.round((step.count / prev) * 100) : null;
                  return (
                    <li key={step.step}>
                      <div className="flex items-baseline justify-between text-sm">
                        <span className="font-semibold text-navy">{i + 1}. {t(`posthog.steps.${step.step}`)}</span>
                        <span className="text-text-secondary">{nf.format(step.count)}{rate !== null && <span className="ml-2 text-xs text-text-muted">{t("posthog.stepRate", { pct: `${rate} %` })}</span>}</span>
                      </div>
                      <div className="mt-1 h-3 rounded-full bg-blue-50"><div className="h-3 rounded-full bg-blue" style={{ width: `${Math.max(step.count ? 3 : 0, (step.count / top) * 100)}%` }} /></div>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-4 text-xs text-text-muted">{t("posthog.funnelNote")}</p>
            </div>
            <div className="rounded-2xl border border-border bg-white p-6">
              <dl className="grid grid-cols-3 gap-4 text-sm">
                <div><dt className="text-text-secondary">{t("posthog.visitors")}</dt><dd className="mt-1 text-2xl font-bold text-navy">{nf.format(d.visitors)}</dd></div>
                <div><dt className="text-text-secondary">{t("posthog.sessions")}</dt><dd className="mt-1 text-2xl font-bold text-navy">{nf.format(d.sessions)}</dd></div>
                <div><dt className="text-text-secondary">{t("posthog.recordings")}</dt><dd className="mt-1 text-2xl font-bold text-navy">{d.recordedSessions === null ? "—" : nf.format(d.recordedSessions)}</dd></div>
              </dl>
              <h3 className="mt-6 font-bold text-navy">{t("posthog.topClicks")}</h3>
              <ul className="mt-3 divide-y divide-border text-sm">
                {d.topClicks.length ? d.topClicks.map((c) => (
                  <li key={c.text} className="flex justify-between gap-3 py-2"><span className="truncate text-navy">{c.text}</span><span className="shrink-0 font-semibold text-navy">{nf.format(c.clicks)}</span></li>
                )) : <li className="py-2 text-text-muted">{t("google.empty")}</li>}
              </ul>
              <h3 className="mt-6 font-bold text-navy">{t("posthog.ctas")}</h3>
              <ul className="mt-3 divide-y divide-border text-sm">
                {d.ctas.map((c) => (
                  <li key={c.event} className="flex justify-between py-2"><span className="text-navy">{t(`posthog.ctaNames.${c.event}`)}</span><span className="font-semibold text-navy">{nf.format(c.count)}</span></li>
                ))}
              </ul>
              <a href={`${d.projectUrl}/replay/home`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-semibold text-blue underline">{t("posthog.openReplays")}</a>
            </div>
          </div>
        );
      })()}
    </section>
  );
}

/** MARKETING3 — Bing block: clicks, impressions, position, top queries, indexed pages. */
export function BingMarketingSection({ result, t, locale }: { result: BingMarketingResult; t: T; locale: string }) {
  const nf = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA");
  const dec = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  if (result.status === "not_configured") return <Pending id="bing-title" title={t("bing.title")} description={t("bing.pending")} missing={result.missing} t={t} />;

  return (
    <section className="mt-8" aria-labelledby="bing-title">
      <h2 id="bing-title" className="text-xl font-bold text-navy">{t("bing.title")}</h2>
      <p className="mt-1 text-sm text-text-secondary">{t("bing.description")}</p>
      {result.status === "error" ? <ErrorNote text={t("bing.error")} /> : (() => {
        const d = result.data;
        const tiles = [
          { key: "clicks", value: nf.format(d.clicks.current), sub: t("bing.previous", { value: nf.format(d.clicks.previous) }), tone: "border-t-lilac" },
          { key: "impressions", value: nf.format(d.impressions.current), sub: t("bing.previous", { value: nf.format(d.impressions.previous) }), tone: "border-t-sky" },
          { key: "position", value: d.position ? dec.format(d.position) : "—", sub: "", tone: "border-t-navy" },
          { key: "indexed", value: d.pagesInIndex === null ? "—" : nf.format(d.pagesInIndex), sub: "", tone: "border-t-mint" },
        ];
        return (
          <>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {tiles.map((tile) => (
                <div key={tile.key} className={`rounded-2xl border border-border border-t-[5px] bg-white p-5 ${tile.tone}`}>
                  <p className="text-sm text-text-secondary">{t(`bing.tiles.${tile.key}`)}</p>
                  <p className="mt-1 text-3xl font-bold text-navy">{tile.value}</p>
                  {tile.sub && <p className="mt-1 text-xs text-text-muted">{tile.sub}</p>}
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-border bg-white p-6">
              <h3 className="font-bold text-navy">{t("bing.topQueries")}</h3>
              {d.topQueries.length ? (
                <div className="mt-3 overflow-x-auto"><table className="w-full text-left text-sm">
                  <thead className="text-xs uppercase tracking-wide text-text-muted"><tr><th className="py-1">{t("google.query")}</th><th className="py-1 text-right">{t("bing.tiles.clicks")}</th><th className="py-1 text-right">{t("bing.tiles.impressions")}</th><th className="py-1 text-right">{t("google.pos")}</th></tr></thead>
                  <tbody className="divide-y divide-border">
                    {d.topQueries.map((q) => (
                      <tr key={q.query}><td className="py-2 pr-3 text-navy [overflow-wrap:anywhere]">{q.query}</td><td className="py-2 text-right font-semibold text-navy">{q.clicks}</td><td className="py-2 text-right text-text-secondary">{nf.format(q.impressions)}</td><td className="py-2 text-right text-text-secondary">{q.position ? dec.format(q.position) : "—"}</td></tr>
                    ))}
                  </tbody>
                </table></div>
              ) : <p className="mt-3 text-sm text-text-muted">{t("bing.empty")}</p>}
            </div>
          </>
        );
      })()}
    </section>
  );
}
