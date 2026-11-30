import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { findInterviewQuestion, INTERVIEW_MAX_ANSWER_SECONDS, INTERVIEW_MIN_ANSWER_SECONDS, INTERVIEW_QUESTIONS } from "@/lib/interview/questions";
import {
  deleteInterviewRecording,
  generateInterviewAnswerKey,
  MAX_INTERVIEW_ANSWER_BYTES,
  normaliseAudioMimeType,
  putInterviewRecording,
} from "@/lib/interviewStorage";

/**
 * TUTOR-AUTO1 — stores one spoken answer of the candidate's online interview.
 * Only the candidate themself, while their interview is open; a new take of
 * the same question replaces the previous recording.
 */
export const maxDuration = 60;

export async function POST(request: Request) {
  const session = await auth();
  const user = session?.user;
  if (!user || user.role !== "TUTOR") return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const tutor = await db.tutorProfile.findUnique({ where: { userId: user.id }, select: { id: true, applicationStatus: true } });
  if (!tutor || tutor.applicationStatus !== "INTERVIEW_REQUIRED") return NextResponse.json({ error: "notOpen" }, { status: 409 });
  const interview = await db.tutorInterview.findFirst({
    where: { tutorProfileId: tutor.id, mode: "AI", status: "SCHEDULED" },
    orderBy: { scheduledAt: "desc" },
    select: { id: true },
  });
  if (!interview) return NextResponse.json({ error: "notStarted" }, { status: 409 });

  const form = await request.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const questionKey = String(form.get("questionKey") ?? "");
  const question = findInterviewQuestion(questionKey);
  const durationSeconds = Math.round(Number(form.get("durationSeconds")));
  const file = form.get("audio");
  if (!question || !(file instanceof Blob)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (!Number.isFinite(durationSeconds) || durationSeconds < INTERVIEW_MIN_ANSWER_SECONDS || durationSeconds > INTERVIEW_MAX_ANSWER_SECONDS + 10) {
    return NextResponse.json({ error: "duration" }, { status: 400 });
  }
  const mimeType = normaliseAudioMimeType(file.type);
  if (!mimeType) return NextResponse.json({ error: "type" }, { status: 415 });
  if (file.size === 0 || file.size > MAX_INTERVIEW_ANSWER_BYTES) return NextResponse.json({ error: "size" }, { status: 413 });

  const buffer = Buffer.from(await file.arrayBuffer());
  const key = generateInterviewAnswerKey({ userId: user.id, mimeType });
  await putInterviewRecording(key, mimeType, buffer);

  const previous = await db.tutorInterviewAnswer.findUnique({
    where: { tutorInterviewId_questionKey: { tutorInterviewId: interview.id, questionKey } },
    select: { audioStorageKey: true },
  });
  const position = INTERVIEW_QUESTIONS.findIndex((q) => q.key === questionKey);
  await db.tutorInterviewAnswer.upsert({
    where: { tutorInterviewId_questionKey: { tutorInterviewId: interview.id, questionKey } },
    create: { tutorInterviewId: interview.id, questionKey, position, audioStorageKey: key, mimeType, sizeBytes: buffer.length, durationSeconds },
    update: { audioStorageKey: key, mimeType, sizeBytes: buffer.length, durationSeconds, recordedAt: new Date(), transcript: null, transcribedAt: null, aiScore: null, aiNotes: null },
  });
  if (previous) await deleteInterviewRecording(previous.audioStorageKey).catch(() => {});

  return NextResponse.json({ ok: true });
}
