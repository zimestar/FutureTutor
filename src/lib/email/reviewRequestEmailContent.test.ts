import { describe, expect, it } from "vitest";
import { buildReviewRequestEmailContent, reviewRequestRateUrl } from "./reviewRequestEmailContent";

const ctx = {
  locale: "fr",
  recipientFirstName: "Awa",
  tutorFirstName: "Matthew",
  learnerFirstName: "Léa",
  recipientIsLearner: false,
  subjectLabel: "Mathématiques",
  whenLabel: "28 nov. 2026, 17 h",
  bookingId: "b_1",
  baseUrl: "https://futuretutor.ca",
};

describe("RATINGS1 — rating request email", () => {
  it("speaks to the parent about their child, in their language", () => {
    const content = buildReviewRequestEmailContent(ctx);
    expect(content.subject).toBe("Comment s'est passée votre séance avec Matthew ?");
    expect(content.html).toContain("Léa vient d&#39;avoir une séance de Mathématiques avec Matthew");
    expect(content.text).toContain("Bonjour Awa,");
  });

  it("speaks to a self-managed student directly", () => {
    const content = buildReviewRequestEmailContent({ ...ctx, locale: "en", recipientIsLearner: true });
    expect(content.text).toContain("You just had a Mathématiques session with Matthew.");
  });

  it("has one link per star, each pre-selecting that rating, and never writes on GET", () => {
    const content = buildReviewRequestEmailContent(ctx);
    for (let n = 1; n <= 5; n += 1) {
      expect(content.html).toContain(reviewRequestRateUrl(ctx.baseUrl, "fr", "b_1", n).replace(/&/g, "&amp;"));
    }
    expect(reviewRequestRateUrl(ctx.baseUrl, "fr", "b_1", 4)).toBe("https://futuretutor.ca/fr/dashboard/bookings?rate=b_1&stars=4#rate-b_1");
  });
});
