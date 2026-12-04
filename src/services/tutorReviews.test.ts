import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ canPay: true }));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/db", () => ({ db: {} }));
vi.mock("@/lib/audit", () => ({ writeAuditLog: vi.fn() }));
vi.mock("@/services/studentAuthorization", () => ({
  resolveStudentCapabilities: vi.fn(async () => ({ canPayForStudent: mocks.canPay })),
}));

import { checkReviewEligibility, recomputeTutorRating } from "./tutorReviews";
import { hasPublicRating } from "@/lib/ratings";

const NOW = new Date("2026-12-04T12:00:00Z");
const booking = (over: Record<string, unknown> = {}) => ({
  tutorProfileId: "tutor-1",
  studentProfileId: "student-1",
  endAt: new Date("2026-12-01T12:00:00Z"),
  session: { status: "COMPLETED" },
  review: null,
  ...over,
});
const clientWith = (row: unknown) => ({ booking: { findUnique: vi.fn(async () => row) } }) as never;

describe("RATINGS1 — who can rate which session", () => {
  beforeEach(() => {
    mocks.canPay = true;
  });

  it("the parent (or self-managed student) can rate a completed session", async () => {
    expect(await checkReviewEligibility(clientWith(booking()), "parent-1", "b1", NOW)).toEqual({ ok: true, tutorProfileId: "tutor-1", studentProfileId: "student-1" });
  });

  it("a child's own login (no financial authority) cannot rate", async () => {
    mocks.canPay = false;
    expect(await checkReviewEligibility(clientWith(booking()), "child-1", "b1", NOW)).toEqual({ ok: false, reason: "not_authorized" });
  });

  it("only completed sessions, once, within 60 days", async () => {
    expect(await checkReviewEligibility(clientWith(booking({ session: { status: "NO_SHOW" } })), "p", "b1", NOW)).toMatchObject({ reason: "not_completed" });
    expect(await checkReviewEligibility(clientWith(booking({ session: null })), "p", "b1", NOW)).toMatchObject({ reason: "not_completed" });
    expect(await checkReviewEligibility(clientWith(booking({ review: { id: "r" } })), "p", "b1", NOW)).toMatchObject({ reason: "already_reviewed" });
    expect(await checkReviewEligibility(clientWith(booking({ endAt: new Date("2026-09-01T12:00:00Z") })), "p", "b1", NOW)).toMatchObject({ reason: "window_closed" });
    expect(await checkReviewEligibility(clientWith(null), "p", "b1", NOW)).toMatchObject({ reason: "not_found" });
  });
});

describe("RATINGS1 — aggregate and public threshold", () => {
  it("recomputes the average from published reviews only", async () => {
    const update = vi.fn();
    const aggregate = vi.fn(async () => ({ _avg: { rating: 4.333333 }, _count: { _all: 3 } }));
    const result = await recomputeTutorRating({ review: { aggregate }, tutorProfile: { update } } as never, "tutor-1");
    expect(aggregate).toHaveBeenCalledWith(expect.objectContaining({ where: { tutorProfileId: "tutor-1", status: "PUBLISHED" } }));
    expect(result).toEqual({ ratingAverage: 4.33, reviewCount: 3 });
    expect(update).toHaveBeenCalledWith({ where: { id: "tutor-1" }, data: { ratingAverage: 4.33, reviewCount: 3 } });
  });

  it("resets to zero when every review is hidden", async () => {
    const update = vi.fn();
    const result = await recomputeTutorRating({ review: { aggregate: async () => ({ _avg: { rating: null }, _count: { _all: 0 } }) }, tutorProfile: { update } } as never, "tutor-1");
    expect(result).toEqual({ ratingAverage: 0, reviewCount: 0 });
  });

  it("stars are public only from 3 ratings", () => {
    expect(hasPublicRating({ reviewCount: 2 })).toBe(false);
    expect(hasPublicRating({ reviewCount: 3 })).toBe(true);
  });
});
