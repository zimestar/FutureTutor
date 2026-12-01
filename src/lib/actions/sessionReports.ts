"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { getAppBaseUrl } from "@/lib/appUrl";
import { SessionReportError, sessionReportInputSchema, submitSessionReport } from "@/services/sessionReports";

/** SESSION-REPORT1 — the tutor submits the post-session report for the parent(s). */
export type SessionReportFormState = { ok?: boolean; error?: string } | undefined;

export async function submitSessionReportAction(_prev: SessionReportFormState, formData: FormData): Promise<SessionReportFormState> {
  const session = await auth();
  const user = session?.user;
  if (!user?.id || user.role !== "TUTOR") return { error: "notTutor" };
  const bookingId = formData.get("bookingId");
  if (typeof bookingId !== "string" || !bookingId) return { error: "invalidInput" };
  const parsed = sessionReportInputSchema.safeParse({
    topics: formData.get("topics"),
    engagement: formData.get("engagement"),
    understanding: formData.get("understanding"),
    homeworkGiven: formData.get("homeworkGiven") === "yes",
    homework: formData.get("homework") ?? "",
    summary: formData.get("summary"),
    nextSteps: formData.get("nextSteps") ?? "",
  });
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path[0];
    return { error: field === "summary" ? "summaryTooShort" : field === "topics" ? "topicsRequired" : "invalidInput" };
  }
  if (parsed.data.homeworkGiven && !parsed.data.homework) return { error: "homeworkRequired" };
  try {
    await submitSessionReport(bookingId, user.id, parsed.data, await getAppBaseUrl());
  } catch (error) {
    if (error instanceof SessionReportError) return { error: error.code };
    console.error("[session-report] submit failed", error instanceof Error ? error.message : String(error));
    return { error: "unexpected" };
  }
  revalidatePath("/[locale]/session/[bookingId]", "page");
  revalidatePath("/[locale]/tutor/dashboard", "page");
  return { ok: true };
}
