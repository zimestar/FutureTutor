import { z } from "zod";
import { checkRateLimit, getClientIp, RATE_LIMITS } from "@/lib/rateLimit";
import { getEmailDeliveryMode, getEmailFromAddress } from "@/lib/email/emailDeliveryConfig";
import { getResendClient } from "@/lib/email/resendClient";
import { buildWelcomeChatContactEmail, welcomeChatInbox } from "@/lib/welcomeChat/contactEmail";
import { WELCOME_CHAT_MAX_MESSAGE_CHARS, WELCOME_CHAT_MAX_TURNS } from "@/lib/welcomeChat/systemPrompt";

/**
 * WELCOME-CHAT1 — a visitor of the welcome bubble leaves their email for the
 * team. One email to the team mailbox (Reply-To: the visitor). Nothing is
 * sent to the visitor's address from here, so the endpoint cannot be used to
 * relay mail to third parties.
 */
const bodySchema = z.object({
  locale: z.enum(["fr", "en"]),
  name: z.string().trim().max(80).optional().nullable(),
  email: z.string().trim().toLowerCase().email().max(200),
  message: z.string().trim().min(2).max(2000),
  intent: z.enum(["find_tutor", "become_tutor", "learn_more"]).optional().nullable(),
  page: z.string().trim().max(200).regex(/^\/[^\s]*$/).optional().nullable(),
  transcript: z
    .array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().max(WELCOME_CHAT_MAX_MESSAGE_CHARS * 3) }))
    .max(WELCOME_CHAT_MAX_TURNS * 2)
    .default([]),
});

export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path[0];
    return Response.json({ error: "INVALID", field: typeof field === "string" ? field : null }, { status: 400 });
  }

  const ip = getClientIp(request.headers) ?? "unknown";
  const limit = await checkRateLimit(`welcomeChatContact:ip:${ip}`, RATE_LIMITS.welcomeChatContactByIp);
  if (!limit.allowed) return Response.json({ error: "RATE_LIMITED" }, { status: 429 });

  const c = parsed.data;
  const content = buildWelcomeChatContactEmail({
    locale: c.locale,
    name: c.name || null,
    email: c.email,
    message: c.message,
    intent: c.intent ?? null,
    page: c.page ?? null,
    transcript: c.transcript,
  });

  try {
    if (getEmailDeliveryMode() !== "resend") {
      console.log(`[welcome-chat] DEV ONLY — would email "${content.subject}" to ${welcomeChatInbox()}`);
    } else {
      const { error } = await getResendClient().emails.send({
        from: getEmailFromAddress(),
        to: welcomeChatInbox(),
        replyTo: c.email,
        subject: content.subject,
        html: content.html,
        text: content.text,
      });
      if (error) throw new Error(error.name);
    }
  } catch (error) {
    console.error("[welcome-chat] contact email failed", error instanceof Error ? error.message : "");
    return Response.json({ error: "FAILED" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
