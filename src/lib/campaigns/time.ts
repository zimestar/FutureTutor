/** CAMPAIGNS1 — campaign dates are typed and shown in Alberta time. */
export const CAMPAIGN_TIME_ZONE = "America/Edmonton";

function offsetHours(instant: Date): number {
  const value = new Intl.DateTimeFormat("en-US", { timeZone: CAMPAIGN_TIME_ZONE, timeZoneName: "shortOffset" })
    .formatToParts(instant)
    .find((part) => part.type === "timeZoneName")?.value;
  const hours = Number((value ?? "GMT-7").replace("GMT", "") || "0");
  return Number.isFinite(hours) ? hours : -7;
}

/** "2026-12-05T09:00" (Alberta wall clock) → UTC instant. */
export function albertaLocalToUtc(local: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(local)) return null;
  const naive = new Date(`${local}:00Z`);
  if (Number.isNaN(naive.getTime())) return null;
  // Two passes settle the offset across a DST change.
  let instant = new Date(naive.getTime() - offsetHours(naive) * 3600_000);
  instant = new Date(naive.getTime() - offsetHours(instant) * 3600_000);
  return instant;
}

/** UTC instant → "2026-12-05T09:00" in Alberta time (for datetime-local inputs). */
export function utcToAlbertaLocal(instant: Date): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: CAMPAIGN_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(instant)
      .map((p) => [p.type, p.value])
  );
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

/** Alberta calendar day ("2026-12-05") of an instant. */
export function albertaDay(instant: Date): string {
  return utcToAlbertaLocal(instant).slice(0, 10);
}
