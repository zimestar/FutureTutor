import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { getInterviewRecording } from "@/lib/interviewStorage";
import { requireAdminPermission } from "@/services/adminPermissions";

/** TUTOR-AUTO1 — plays back one recorded interview answer, for reviewing admins only. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  try {
    await requireAdminPermission(session, "ADMIN_TUTORS_REVIEW");
  } catch {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const answer = await db.tutorInterviewAnswer.findUnique({ where: { id }, select: { audioStorageKey: true, mimeType: true } });
  if (!answer) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const buffer = await getInterviewRecording(answer.audioStorageKey);
  return new NextResponse(new Uint8Array(buffer), {
    headers: { "Content-Type": answer.mimeType, "Content-Disposition": "inline", "Cache-Control": "private, no-store" },
  });
}
