import "@/test-support/useVerifiedTestDatabase"; // must precede @/lib/db
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { ADMIN_TOOLS, findAdminTool, type AdminTool } from "./tools";

// ADMIN-AI1 — every admin-assistant tool runs against a real database with
// valid input, rejects invalid input, and none of them writes anything.

const ctx = { adminUserId: "test-admin", now: new Date() };

const sampleInput: Record<string, unknown> = {
  get_daily_briefing: {},
  search_users: { query: "test" },
  get_user_overview: { userId: "does-not-exist" },
  list_tutor_applications: { waitingOn: "admin" },
  get_tutor: { tutorProfileId: "does-not-exist" },
  find_tutors: { subject: "math", mode: "ONLINE" },
  list_matching_leads: { status: "OPEN" },
  list_bookings: {},
  get_revenue_summary: { from: "2026-01-01", to: "2026-12-31" },
  get_marketing_overview: { days: 30 },
  list_admins: {},
  list_campaigns: {},
  get_campaign: { campaignId: "does-not-exist" },
  count_campaign_audience: { audience: { roles: ["TUTOR"] }, kind: "SERVICE" },
  list_campaign_images: {},
};

describe("ADMIN-AI1 — admin assistant tools", () => {
  it("covers every tool with a sample", () => {
    expect(ADMIN_TOOLS.map((t) => t.name).sort()).toEqual(Object.keys(sampleInput).sort());
  });

  it.each(ADMIN_TOOLS.map((t) => [t.name, t] as const))("%s runs read-only queries without error", async (_name, tool) => {
    const typed = tool as AdminTool;
    const parsed = typed.input.parse(sampleInput[typed.name]);
    const result = await typed.run(parsed, ctx);
    expect(result).toBeDefined();
    expect(JSON.stringify(result).length).toBeGreaterThan(1);
  });

  it("validates model input before running", () => {
    expect(findAdminTool("search_users")?.input.safeParse({ query: "a" }).success).toBe(false);
    expect(findAdminTool("list_bookings")?.input.safeParse({ from: "yesterday" }).success).toBe(false);
    expect(findAdminTool("get_daily_briefing")?.input.safeParse({ extra: 1 }).success).toBe(false);
    expect(findAdminTool("delete_everything")).toBeUndefined();
  });

  it("is read-only in phase 1: no tool source writes to the database", () => {
    const source = readFileSync("src/lib/adminAssistant/tools.ts", "utf8");
    expect(source).not.toMatch(/\.(create|createMany|update|updateMany|upsert|delete|deleteMany)\(/);
    expect(source).not.toMatch(/\$executeRaw|\$queryRaw/);
    // Never reaches Stripe (money) from the assistant.
    expect(source).not.toMatch(/from ["'](stripe|@\/services\/stripe[^"']*|@\/services\/payments[^"']*|@\/services\/tutorTransfers)["']/);
  });

  it("only the super administrator reaches the route in phase 1", () => {
    const route = readFileSync("src/app/api/admin/assistant/route.ts", "utf8");
    expect(route).toContain(`admin.role !== "SUPER_ADMIN"`);
    expect(route).toContain("hasAdminPermission");
  });
});
