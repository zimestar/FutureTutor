import { escapeHtml } from "@/lib/email/emailShell";

/**
 * WELCOME-CHAT1 — the email the team receives when a visitor of the welcome
 * bubble leaves their address. Reply-To is the visitor, so answering from the
 * mailbox goes straight to them.
 */
export const WELCOME_CHAT_DEFAULT_INBOX = "bonjour@futuretutor.ca";

export function welcomeChatInbox(): string {
  return process.env.WELCOME_CHAT_INBOX?.trim() || WELCOME_CHAT_DEFAULT_INBOX;
}

export interface WelcomeChatContact {
  locale: "fr" | "en";
  name: string | null;
  email: string;
  message: string;
  intent: "find_tutor" | "become_tutor" | "learn_more" | null;
  page: string | null;
  transcript: { role: "user" | "assistant"; text: string }[];
}

const INTENT_LABEL = { find_tutor: "Cherche un tuteur", become_tutor: "Veut devenir tuteur", learn_more: "Se renseigne" } as const;

export function buildWelcomeChatContactEmail(c: WelcomeChatContact) {
  const who = c.name ? `${c.name} <${c.email}>` : c.email;
  const intent = c.intent ? INTENT_LABEL[c.intent] : "Non précisé";
  const subject = `Ika accueil — ${c.name || c.email} (${intent.toLowerCase()})`;
  const meta = [`De : ${who}`, `Intention : ${intent}`, `Langue : ${c.locale.toUpperCase()}`, ...(c.page ? [`Page : ${c.page}`] : [])];
  const transcript = c.transcript.map((m) => `${m.role === "user" ? "Visiteur" : "Ika"} : ${m.text}`);

  const text = [
    "Nouveau message laissé dans la bulle Ika du site.",
    "",
    ...meta,
    "",
    "Message :",
    c.message,
    ...(transcript.length ? ["", "Conversation avec Ika :", ...transcript] : []),
    "",
    "Répondez simplement à ce courriel : la réponse part directement au visiteur.",
  ].join("\n");

  const e = escapeHtml;
  const bubble = (m: { role: string; text: string }) =>
    `<tr><td style="padding:4px 0;"><div style="display:inline-block;max-width:92%;padding:8px 12px;border-radius:12px;font-size:14px;line-height:20px;${
      m.role === "user" ? "background:#E8EEFF;color:#0D1B2A;" : "background:#F3F0FF;color:#334155;"
    }"><strong>${m.role === "user" ? "Visiteur" : "Ika"}</strong><br/>${e(m.text).replace(/\n/g, "<br/>")}</div></td></tr>`;
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#F1EFEA;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:16px;">
<tr><td style="height:6px;background:#8B7CF6;border-radius:16px 16px 0 0;font-size:0;">&nbsp;</td></tr>
<tr><td style="padding:24px 28px 8px;"><h1 style="margin:0 0 12px;font-size:20px;color:#0D1B2A;">Nouveau message — bulle Ika</h1>
<p style="margin:0;font-size:14px;line-height:22px;color:#64748B;">${meta.map(e).join("<br/>")}</p></td></tr>
<tr><td style="padding:12px 28px;"><p style="margin:0 0 6px;font-size:13px;font-weight:700;color:#0D1B2A;">Message</p>
<p style="margin:0;padding:12px 14px;background:#FFF8E6;border-radius:12px;font-size:15px;line-height:23px;color:#0D1B2A;">${e(c.message).replace(/\n/g, "<br/>")}</p></td></tr>
${transcript.length ? `<tr><td style="padding:12px 28px;"><p style="margin:0 0 6px;font-size:13px;font-weight:700;color:#0D1B2A;">Conversation avec Ika</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${c.transcript.map(bubble).join("")}</table></td></tr>` : ""}
<tr><td style="padding:12px 28px 24px;font-size:13px;color:#64748B;">Répondez simplement à ce courriel : la réponse part directement au visiteur.</td></tr>
</table></body></html>`;

  return { subject, html, text };
}
