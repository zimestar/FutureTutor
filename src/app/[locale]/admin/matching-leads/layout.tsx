import type { ReactNode } from "react";
import { auth } from "@/lib/auth";
import { requireAdminPermission } from "@/services/adminPermissions";

/** MATCHING-LEADS1 — every page below requires ADMIN_QUICKMATCH_READ. */
export default async function MatchingLeadsLayout({ children }: { children: ReactNode }) {
  await requireAdminPermission(await auth(), "ADMIN_QUICKMATCH_READ");
  return children;
}
