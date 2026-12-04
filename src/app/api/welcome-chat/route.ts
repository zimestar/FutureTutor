import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { checkRateLimit, getClientIp, RATE_LIMITS } from "@/lib/rateLimit";
import {
  WELCOME_CHAT_MAX_MESSAGE_CHARS,
  WELCOME_CHAT_MAX_OUTPUT_TOKENS,
  WELCOME_CHAT_MAX_TURNS,
  WELCOME_CHAT_MODEL,
  parseWelcomeChatAnswer,
  welcomeChatSystemPrompt,
} from "@/lib/welcomeChat/systemPrompt";

/**
 * WELCOME-CHAT1 — public endpoint behind the Ika welcome bubble. No account
 * needed, so it is rate limited per IP and capped in turns and length.
 * Nothing is stored: the conversation lives in the visitor's browser and is
 * only sent to the team if the visitor leaves their email (./contact).
 *
 * Responses: 200 {text, handoff} · 400 invalid · 429 rate limited ·
 * 503 not configured (the bubble then offers the email form directly) ·
 * 502 upstream failure.
 */
const bodySchema = z.object({
  locale: z.enum(["fr", "en"]),
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().trim().min(1).max(WELCOME_CHAT_MAX_MESSAGE_CHARS * 3) }))
    .min(1)
    .max(WELCOME_CHAT_MAX_TURNS * 2),
});

export async function POST(request: Request) {
  if (!process.env.ANTHROPIC_API_KEY?.trim()) return Response.json({ error: "NOT_CONFIGURED" }, { status: 503 });

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "INVALID" }, { status: 400 });
  const { locale, messages } = parsed.data;
  const last = messages[messages.length - 1];
  if (last.role !== "user" || last.text.length > WELCOME_CHAT_MAX_MESSAGE_CHARS) return Response.json({ error: "INVALID" }, { status: 400 });
  if (messages.filter((m) => m.role === "user").length > WELCOME_CHAT_MAX_TURNS) return Response.json({ error: "TOO_LONG" }, { status: 400 });

  const ip = getClientIp(request.headers) ?? "unknown";
  const limit = await checkRateLimit(`welcomeChat:ip:${ip}`, RATE_LIMITS.welcomeChatByIp);
  if (!limit.allowed) return Response.json({ error: "RATE_LIMITED" }, { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } });

  // The conversation must start with a user turn for the API.
  const firstUser = messages.findIndex((m) => m.role === "user");
  const turns = messages.slice(firstUser).map((m) => ({ role: m.role, content: m.text }));

  try {
    const client = new Anthropic();
    const response = await client.messages.create({
      model: WELCOME_CHAT_MODEL,
      max_tokens: WELCOME_CHAT_MAX_OUTPUT_TOKENS,
      system: [{ type: "text", text: welcomeChatSystemPrompt(locale), cache_control: { type: "ephemeral" } }],
      messages: turns,
    });
    const raw = response.content.map((block) => (block.type === "text" ? block.text : "")).join("");
    return Response.json(parseWelcomeChatAnswer(raw));
  } catch (error) {
    console.error("[welcome-chat] request failed", error instanceof Anthropic.APIError ? error.status : error instanceof Error ? error.name : "");
    return Response.json({ error: "UPSTREAM" }, { status: 502 });
  }
}
