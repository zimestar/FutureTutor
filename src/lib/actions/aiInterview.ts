"use server";

import { after } from "next/server";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { INTERVIEW_QUESTIONS } from "@/lib/interview/questions";
import { requireAdminPermission } from "@/services/adminPermissions";
import { InterviewIncompleteError, startAiInterview, submitAiInterview } from "@/services/tutorApplicationWorkflow";
import { scoreAiInterview } from "@/services/aiInterviewScoring";

async function currentTutor() {
  const session = await auth();
  if (!session?.user || session.user.role !== "TUTOR") return null;
  return db.tutorProfile.findUnique({ where: { userId: session.user.id }, select: { id: true, userId: true } });
}

/** TUTOR-AUTO1 — opens or resumes the candidate's online interview; returns the questions already answered. */
export async function startAiInterviewAction(locale: string): Promise<{ ok: true; answeredKeys: string[] } | { ok: false }> {
  const tutor = await currentTutor();
  if (!tutor) return { ok: false };
  try {
    const interview = await startAiInterview(tutor.id, locale);
    const answers = await db.tutorInterviewAnswer.findMany({ where: { tutorInterviewId: interview.id }, select: { questionKey: true } });
    return { ok: true, answeredKeys: answers.map((a) => a.questionKey) };
  } catch {
    return { ok: false };
  }
}

/** TUTOR-AUTO1 — closes the interview (every question answered) and starts the AI pre-scoring in the background. */
export async function submitAiInterviewAction(): Promise<{ ok: boolean; error?: "incomplete" | "unavailable" }> {
  const tutor = await currentTutor();
  if (!tutor) return { ok: false, error: "unavailable" };
  try {
    const { interviewId } = await submitAiInterview(tutor.id, tutor.userId, INTERVIEW_QUESTIONS.map((q) => q.key));
    after(() => scoreAiInterview(interviewId));
    revalidatePath("/tutor/dashboard");
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof InterviewIncompleteError ? "incomplete" : "unavailable" };
  }
}

/** Admin: re-runs transcription + AI pre-scoring (e.g. after a provider outage). */
export async function rescoreAiInterviewAction(tutorInterviewId: string, tutorProfileId: string) {
  const session = await auth();
  try {
    await requireAdminPermission(session, "ADMIN_TUTORS_REVIEW");
  } catch {
    return;
  }
  await scoreAiInterview(tutorInterviewId);
  revalidatePath(`/admin/tutors/${tutorProfileId}`);
}
