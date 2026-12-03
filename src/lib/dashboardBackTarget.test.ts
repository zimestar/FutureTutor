import { describe, expect, it } from "vitest";
import { backTargetFor } from "./dashboardBackTarget";

const nav = [
  { label: "Home", href: "/admin" },
  { label: "Campaigns", href: "/admin/campaigns" },
  { label: "Tutors", href: "/admin/tutors/pipeline", activePrefix: "/admin/tutors" },
  { label: "Agreement", href: "/tutor-agreement", openInNewTab: true },
];

describe("backTargetFor", () => {
  it("shows no back button on navigation entries", () => {
    expect(backTargetFor("/admin", nav)).toBeNull();
    expect(backTargetFor("/admin/campaigns", nav)).toBeNull();
    expect(backTargetFor("/admin/tutors/pipeline", nav)).toBeNull();
    expect(backTargetFor("/admin/tutors", nav)).toBeNull();
  });
  it("leads a sub-page back to its section", () => {
    expect(backTargetFor("/admin/campaigns/abc", nav)).toBe("/admin/campaigns");
    expect(backTargetFor("/admin/tutors/t1", nav)).toBe("/admin/tutors/pipeline");
    expect(backTargetFor("/admin/tutors/t1/documents/d1", nav)).toBe("/admin/tutors/pipeline");
  });
  it("falls back to home for pages outside every section", () => {
    expect(backTargetFor("/notifications", nav)).toBe("/admin");
  });
});
