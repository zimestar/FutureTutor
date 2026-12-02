import "@/test-support/useVerifiedTestDatabase"; // must precede @/lib/db
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/lib/db";

// SECURITY (2026-12-01) — Supabase exposes every public table through its
// Data API unless Row Level Security is on. FutureTutor never uses that API
// (Prisma connects as the owner role), so every table must have RLS enabled.
// A new migration that creates a table must also run:
//   ALTER TABLE "<Table>" ENABLE ROW LEVEL SECURITY;
// (API-role grants are revoked by default privileges in migration
// 20261206100000_lock_down_data_api; this guard covers the RLS half.)
describe("Supabase Data API lockdown", () => {
  afterAll(() => db.$disconnect());

  it("every table in the public schema has Row Level Security enabled", async () => {
    const rows = await db.$queryRaw<Array<{ relname: string }>>`
      SELECT c.relname FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p') AND NOT c.relrowsecurity
      ORDER BY c.relname`;
    expect(rows.map((r) => r.relname)).toEqual([]);
  });
});
