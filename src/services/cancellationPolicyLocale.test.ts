import { describe, expect, it } from "vitest";
import { describeCancellationConsequence } from "@/services/cancellationPolicy";

// STRIPE-QA (2026-11-28) — the cancellation preview was English-only on French pages.
describe("describeCancellationConsequence — language", () => {
  const base = { isTutorViewer: false, paymentStatus: "CAPTURED" as const, now: new Date("2026-12-01T12:00:00Z"), sessionStartAt: new Date("2026-12-05T12:00:00Z"), amountCents: 4600, currency: "CAD" };
  it("speaks French on French pages", () => {
    expect(describeCancellationConsequence({ ...base, locale: "fr" })).toBe("Annuler maintenant — remboursement intégral : 46,00 $ CA");
    expect(describeCancellationConsequence({ ...base, isTutorViewer: true, locale: "fr" })).toMatch(/^L'annulation de cette séance rembourse/);
  });
  it("keeps the English wording otherwise", () => {
    expect(describeCancellationConsequence({ ...base, locale: "en" })).toBe("Cancel now — Full refund: 46.00 CAD");
  });
});
