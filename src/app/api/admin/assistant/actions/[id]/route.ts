import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { writeAuditLog } from "@/lib/audit";
import { requireActiveAdmin } from "@/services/adminPermissions";
import { hasAdminPermission } from "@/lib/adminPermission";
import { canRunAction, findAdminAction } from "@/lib/adminAssistant/actions";

/**
 * ADMIN-AI2 — the administrator's decision on an action prepared by the
 * assistant. POST { decision: "confirm" | "cancel", locale }.
 *
 * Only the admin who asked can decide; a PENDING action is claimed
 * atomically (PENDING → EXECUTING) so a double click can never run it twice;
 * rights and input are re-checked at this moment, then the action runs
 * through the same services as the dashboard buttons and is audit-logged.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Body = z.object({ decision: z.enum(["confirm", "cancel"]), locale: z.enum(["fr", "en"]).default("fr") });
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host || new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!sameOrigin(request)) return json({ error: "FORBIDDEN" }, 403);
  let admin;
  try {
    admin = await requireActiveAdmin(await auth());
  } catch {
    return json({ error: "FORBIDDEN" }, 403);
  }
  if (admin.role !== "SUPER_ADMIN") return json({ error: "FORBIDDEN" }, 403);

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ error: "INVALID_REQUEST" }, 400);
  const { decision, locale } = parsed.data;
  const { id } = await params;

  const pending = await db.adminAssistantAction.findUnique({ where: { id } });
  if (!pending || pending.userId !== admin.id) return json({ error: "NOT_FOUND" }, 404);
  if (pending.status !== "PENDING") return json({ status: pending.status, message: pending.result ?? "" });
  const now = new Date();

  if (decision === "cancel") {
    const cancelled = await db.adminAssistantAction.updateMany({ where: { id, status: "PENDING" }, data: { status: "CANCELLED", decidedAt: now } });
    if (cancelled.count) await writeAuditLog({ actorUserId: admin.id, action: "admin_ai.action_cancelled", entityType: "AdminAssistantAction", entityId: id, metadata: { kind: pending.kind } });
    return json({ status: "CANCELLED", message: locale === "fr" ? "Action annulée." : "Action cancelled." });
  }

  if (pending.expiresAt < now) {
    await db.adminAssistantAction.updateMany({ where: { id, status: "PENDING" }, data: { status: "EXPIRED", decidedAt: now } });
    return json({ status: "EXPIRED", message: locale === "fr" ? "Cette proposition a expiré. Redemandez-la à l'assistant." : "This proposal expired. Ask the assistant again." });
  }

  const definition = findAdminAction(pending.kind);
  const input = definition?.input.safeParse(pending.input);
  if (!definition || !input?.success) return json({ error: "INVALID_ACTION" }, 400);
  if (!(await canRunAction(definition, input.data, admin, hasAdminPermission))) return json({ error: "FORBIDDEN" }, 403);

  // Claim it: only one confirmation can ever run it.
  const claimed = await db.adminAssistantAction.updateMany({ where: { id, status: "PENDING" }, data: { status: "EXECUTING", decidedAt: now } });
  if (!claimed.count) return json({ status: "EXECUTING", message: "" });

  try {
    const message = await definition.execute(input.data, { adminUserId: admin.id, role: admin.role, locale });
    await db.adminAssistantAction.update({ where: { id }, data: { status: "EXECUTED", result: message } });
    await writeAuditLog({ actorUserId: admin.id, action: "admin_ai.action_executed", entityType: "AdminAssistantAction", entityId: id, metadata: { kind: pending.kind, via: "admin_assistant" } });
    revalidatePath("/[locale]/admin", "layout");
    return json({ status: "EXECUTED", message });
  } catch (error) {
    const reason = error instanceof Error ? error.message.slice(0, 200) : "FAILED";
    const message = locale === "fr" ? `L'action n'a pas pu être faite (${reason}). Vérifiez la page concernée avant de réessayer.` : `The action could not be done (${reason}). Check the related page.`;
    await db.adminAssistantAction.update({ where: { id }, data: { status: "FAILED", result: message } });
    await writeAuditLog({ actorUserId: admin.id, action: "admin_ai.action_failed", entityType: "AdminAssistantAction", entityId: id, metadata: { kind: pending.kind, reason } });
    return json({ status: "FAILED", message });
  }
}
