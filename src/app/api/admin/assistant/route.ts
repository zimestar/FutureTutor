import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { writeAuditLog } from "@/lib/audit";
import { checkRateLimit } from "@/lib/rateLimit";
import { requireActiveAdmin } from "@/services/adminPermissions";
import { hasAdminPermission } from "@/lib/adminPermission";
import {
  ADMIN_ASSISTANT_HOURLY_REQUESTS,
  ADMIN_ASSISTANT_MAX_HISTORY_MESSAGE_CHARS,
  ADMIN_ASSISTANT_MAX_HISTORY_MESSAGES,
  ADMIN_ASSISTANT_MAX_MESSAGE_CHARS,
  ADMIN_ASSISTANT_MAX_OUTPUT_TOKENS,
  ADMIN_ASSISTANT_MAX_TOOL_RESULT_CHARS,
  ADMIN_ASSISTANT_MAX_TOOL_ROUNDS,
  ADMIN_ASSISTANT_MODEL,
  getAdminAssistantApiKey,
} from "@/lib/adminAssistant/config";
import { ADMIN_ASSISTANT_STATIC_PROMPT, adminAssistantContextPrompt } from "@/lib/adminAssistant/systemPrompt";
import { ADMIN_TOOLS, type AdminTool } from "@/lib/adminAssistant/tools";
import { ADMIN_ACTIONS, canRunAction, type AdminAction } from "@/lib/adminAssistant/actions";

/** A prepared action waits this long for the administrator's click. */
const ACTION_TTL_MS = 30 * 60_000;

/**
 * ADMIN-AI1 — Claude in the admin dashboard. POST { locale, message, history }.
 * Response: newline-delimited JSON events —
 *   {"type":"text","text":"…"}                     streamed answer text
 *   {"type":"tool","name":"…","status":"running"|"done"|"error"}
 *   {"type":"action","action":{id,kind,title,lines,email?,warning?,status}}  a card to confirm
 *   {"type":"done"} / {"type":"error","code":"…"}
 *
 * Phase 1: SUPER_ADMIN only, read-only tools. The model only receives the
 * tools the admin holds, and every call is re-checked before it runs. Each
 * request is logged (AdminAssistantUsage + AuditLog) with the tools used.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

const Body = z.object({
  locale: z.enum(["fr", "en"]),
  message: z.string().trim().min(1).max(ADMIN_ASSISTANT_MAX_MESSAGE_CHARS),
  history: z
    .array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().max(ADMIN_ASSISTANT_MAX_HISTORY_MESSAGE_CHARS) }))
    .max(ADMIN_ASSISTANT_MAX_HISTORY_MESSAGES * 2)
    .default([]),
});

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host || new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/** Keep the most recent turns, starting with a user turn and alternating. */
function trimHistory(history: { role: "user" | "assistant"; text: string }[]): Anthropic.MessageParam[] {
  const recent = history.filter((m) => m.text.trim()).slice(-ADMIN_ASSISTANT_MAX_HISTORY_MESSAGES);
  while (recent.length && recent[0].role !== "user") recent.shift();
  const out: Anthropic.MessageParam[] = [];
  for (const m of recent) {
    if (out.length && out[out.length - 1].role === m.role) continue;
    out.push({ role: m.role, content: m.text });
  }
  if (out.length && out[out.length - 1].role === "user") out.pop();
  return out;
}

async function runTool(tool: AdminTool, rawInput: unknown, ctx: { adminUserId: string; now: Date }): Promise<{ content: string; isError: boolean }> {
  const parsed = tool.input.safeParse(rawInput ?? {});
  if (!parsed.success) return { content: JSON.stringify({ error: "INVALID_INPUT", issues: parsed.error.issues.slice(0, 5).map((i) => `${i.path.join(".")}: ${i.message}`) }), isError: true };
  try {
    const result = await tool.run(parsed.data, ctx);
    const text = JSON.stringify(result);
    return { content: text.length > ADMIN_ASSISTANT_MAX_TOOL_RESULT_CHARS ? `${text.slice(0, ADMIN_ASSISTANT_MAX_TOOL_RESULT_CHARS)}… [truncated]` : text, isError: false };
  } catch (error) {
    console.error("[admin-assistant] tool failed", tool.name, error instanceof Error ? error.message : String(error));
    return { content: JSON.stringify({ error: "TOOL_FAILED" }), isError: true };
  }
}

/** Validates, checks rights, builds the confirmation card and stores the pending action. Never executes. */
async function prepareAction(
  definition: AdminAction,
  rawInput: unknown,
  admin: { id: string; role: "ADMIN" | "SUPER_ADMIN" },
  locale: "fr" | "en",
  emit: (event: unknown) => void
): Promise<{ content: string; isError: boolean }> {
  const parsed = definition.input.safeParse(rawInput ?? {});
  if (!parsed.success) return { content: JSON.stringify({ error: "INVALID_INPUT", issues: parsed.error.issues.slice(0, 5).map((i) => `${i.path.join(".")}: ${i.message}`) }), isError: true };
  if (!(await canRunAction(definition, parsed.data, admin, hasAdminPermission))) {
    return { content: JSON.stringify({ error: "NOT_ALLOWED", message: "This administrator is not allowed to do this; it requires a super administrator." }), isError: true };
  }
  try {
    const result = await definition.prepare(parsed.data, { adminUserId: admin.id, role: admin.role, locale });
    if (!result.ok) return { content: JSON.stringify({ error: result.error }), isError: true };
    const stored = await db.adminAssistantAction.create({
      data: { userId: admin.id, kind: definition.name, input: parsed.data as object, preview: result.preview as object, expiresAt: new Date(Date.now() + ACTION_TTL_MS) },
    });
    emit({ type: "action", action: { id: stored.id, kind: definition.name, status: "PENDING", ...result.preview } });
    return {
      content: JSON.stringify({
        status: "AWAITING_ADMIN_CONFIRMATION",
        actionId: stored.id,
        note: "A confirmation card is now shown to the administrator. Nothing has been done yet. Do not say it is done; tell them to review and click Confirm (or Cancel).",
      }),
      isError: false,
    };
  } catch (error) {
    console.error("[admin-assistant] prepare failed", definition.name, error instanceof Error ? error.message : String(error));
    return { content: JSON.stringify({ error: "PREPARE_FAILED" }), isError: true };
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "FORBIDDEN" }, 403);
  const session = await auth();
  let admin;
  try {
    admin = await requireActiveAdmin(session);
  } catch {
    return json({ error: "FORBIDDEN" }, 403);
  }
  // Phase 1: the super administrator only.
  if (admin.role !== "SUPER_ADMIN") return json({ error: "FORBIDDEN" }, 403);
  const apiKey = getAdminAssistantApiKey();
  if (!apiKey) return json({ error: "NOT_CONFIGURED" }, 503);

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ error: "INVALID_REQUEST" }, 400);
  const { locale, message, history } = parsed.data;

  const limit = await checkRateLimit(`adminAssistant:${admin.id}`, { windowMs: 60 * 60_000, max: ADMIN_ASSISTANT_HOURLY_REQUESTS });
  if (!limit.allowed) return json({ error: "RATE_LIMITED" }, 429);

  const adminUser = { id: admin.id, role: admin.role };
  const allowed: AdminTool[] = [];
  for (const candidate of ADMIN_TOOLS as AdminTool[]) if (await hasAdminPermission(adminUser, candidate.permission)) allowed.push(candidate);
  // ADMIN-AI2 — actions are only PREPARED by the model; the admin confirms each one.
  const actions: AdminAction[] = admin.role === "SUPER_ADMIN" ? (ADMIN_ACTIONS as AdminAction[]) : [];
  const tools: Anthropic.Tool[] = [
    ...allowed.map((t) => ({ name: t.name, description: t.description, input_schema: t.inputSchema })),
    ...actions.map((a) => ({ name: a.name, description: a.description, input_schema: a.inputSchema })),
  ];

  const now = new Date();
  const usage = await db.adminAssistantUsage.create({ data: { userId: admin.id, model: ADMIN_ASSISTANT_MODEL, question: message.slice(0, 500) } });
  const client = new Anthropic({ apiKey });
  const encoder = new TextEncoder();
  const send = (controller: ReadableStreamDefaultController, event: unknown) => controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));

  const system: Anthropic.TextBlockParam[] = [
    { type: "text", text: ADMIN_ASSISTANT_STATIC_PROMPT, cache_control: { type: "ephemeral" } },
    { type: "text", text: adminAssistantContextPrompt({ adminName: session?.user?.name ?? null, role: admin.role, locale, now, toolNames: [...allowed.map((t) => t.name), ...actions.map((a) => a.name)] }) },
  ];

  const body = new ReadableStream({
    async start(controller) {
      const totals = { inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0 };
      const toolNames: string[] = [];
      let status = "FAILED";
      const messages: Anthropic.MessageParam[] = [...trimHistory(history), { role: "user", content: message }];
      try {
        for (let round = 0; round <= ADMIN_ASSISTANT_MAX_TOOL_ROUNDS; round += 1) {
          const stream = client.messages.stream(
            {
              model: ADMIN_ASSISTANT_MODEL,
              max_tokens: ADMIN_ASSISTANT_MAX_OUTPUT_TOKENS,
              thinking: { type: "adaptive" },
              system,
              tools,
              messages,
            },
            { signal: request.signal }
          );
          stream.on("text", (delta) => send(controller, { type: "text", text: delta }));
          const reply = await stream.finalMessage();
          totals.inputTokens += reply.usage.input_tokens ?? 0;
          totals.outputTokens += reply.usage.output_tokens ?? 0;
          totals.cacheReadTokens += reply.usage.cache_read_input_tokens ?? 0;
          totals.cacheWriteTokens += reply.usage.cache_creation_input_tokens ?? 0;

          if (reply.stop_reason === "refusal") {
            status = "REFUSED";
            send(controller, { type: "error", code: "REFUSED" });
            break;
          }
          if (reply.stop_reason === "pause_turn") {
            messages.push({ role: "assistant", content: reply.content });
            continue;
          }
          const calls = reply.content.filter((block): block is Anthropic.ToolUseBlock => block.type === "tool_use");
          if (reply.stop_reason !== "tool_use" || calls.length === 0) {
            status = "COMPLETED";
            send(controller, { type: "done" });
            break;
          }
          if (round === ADMIN_ASSISTANT_MAX_TOOL_ROUNDS) {
            status = "TOO_MANY_STEPS";
            send(controller, { type: "error", code: "TOO_MANY_STEPS" });
            break;
          }

          messages.push({ role: "assistant", content: reply.content });
          const results = await Promise.all(
            calls.map(async (call) => {
              toolNames.push(call.name);
              send(controller, { type: "tool", name: call.name, status: "running" });
              const tool = allowed.find((t) => t.name === call.name);
              const prepared = actions.find((a) => a.name === call.name);
              // Re-checked at run time: only the tools this admin holds can ever run.
              const outcome = tool
                ? await runTool(tool, call.input, { adminUserId: admin.id, now })
                : prepared
                  ? await prepareAction(prepared, call.input, { id: admin.id, role: admin.role }, locale, (event) => send(controller, event))
                  : { content: JSON.stringify({ error: "NOT_ALLOWED", message: "This action requires a super administrator." }), isError: true };
              send(controller, { type: "tool", name: call.name, status: outcome.isError ? "error" : "done" });
              return { type: "tool_result" as const, tool_use_id: call.id, content: outcome.content, is_error: outcome.isError };
            })
          );
          messages.push({ role: "user", content: results });
        }
      } catch (error) {
        const code = error instanceof Anthropic.RateLimitError ? "BUSY" : error instanceof Anthropic.APIError ? "UPSTREAM" : "FAILED";
        if (!request.signal.aborted) {
          console.error("[admin-assistant] request failed", code, error instanceof Anthropic.APIError ? error.status : "", error instanceof Error ? error.message.slice(0, 200) : "");
          try {
            send(controller, { type: "error", code });
          } catch {
            /* stream already closed */
          }
        }
      } finally {
        await db.adminAssistantUsage
          .update({ where: { id: usage.id }, data: { status, toolNames, ...totals, completedAt: new Date() } })
          .catch(() => undefined);
        await writeAuditLog({ actorUserId: admin.id, action: "admin_ai.request", entityType: "AdminAssistantUsage", entityId: usage.id, metadata: { status, tools: toolNames } }).catch(() => undefined);
        try {
          controller.close();
        } catch {
          /* already closed */
        }
      }
    },
  });

  return new Response(body, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" },
  });
}
