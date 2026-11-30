"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { requireAdminPermission } from "@/services/adminPermissions";
import { db } from "@/lib/db";
import { acknowledgeTrainingModule, requireTraining, completeTraining } from "@/services/tutorApplicationWorkflow";
import { findTrainingModule, scoreTrainingCheck, TRAINING_MODULES, trainingDbSlug } from "@/content/training";

async function requireTutorProfile() {
  const session = await auth();
  if (!session?.user || session.user.role !== "TUTOR") return null;
  return db.tutorProfile.findUnique({ where: { userId: session.user.id } });
}

async function requireAdmin() {
  const session = await auth();
  try { return await requireAdminPermission(session, "ADMIN_TUTORS_REVIEW"); } catch { return null; }
}

export async function acknowledgeTrainingModuleAction(trainingModuleId: string) {
  const tutorProfile = await requireTutorProfile();
  if (!tutorProfile) return;

  await acknowledgeTrainingModule(tutorProfile.id, trainingModuleId);

  const [requiredModules, completedCount] = await Promise.all([
    db.trainingModule.count({ where: { isRequired: true, isActive: true } }),
    db.tutorTrainingProgress.count({
      where: { tutorProfileId: tutorProfile.id, completedAt: { not: null } },
    }),
  ]);
  if (requiredModules > 0 && completedCount >= requiredModules && tutorProfile.applicationStatus === "TRAINING_REQUIRED") {
    try {
      await completeTraining(tutorProfile.id, tutorProfile.userId);
    } catch {
      // Someone else may have already advanced it — safe to ignore.
    }
  }

  revalidatePath("/tutor/training");
}

export async function requireTrainingAction(tutorProfileId: string) {
  const admin = await requireAdmin();
  if (!admin) return;
  await requireTraining(tutorProfileId, admin.id);
  revalidatePath(`/admin/tutors/${tutorProfileId}`);
}

// --- TUTOR-TRAINING2: interactive modules ---------------------------------


export type CompleteModuleResult =
  | { ok: true; passed: boolean; correct: number; total: number; allDone: boolean; nextSlug: string | null }
  | { ok: false; error: "notATutor" | "locked" | "unknownModule" | "notInTraining" };

/**
 * Scores a module check on the server (never trusting the client's verdict).
 * A pass records the module as complete; the last one completes the training,
 * which opens the exam on its own.
 */
export async function completeTrainingModuleAction(slug: string, answers: Record<string, number>): Promise<CompleteModuleResult> {
  const tutorProfile = await requireTutorProfile();
  if (!tutorProfile) return { ok: false, error: "notATutor" };
  const content = findTrainingModule(slug);
  if (!content) return { ok: false, error: "unknownModule" };

  const index = TRAINING_MODULES.findIndex((m) => m.slug === slug);
  const nextSlug = TRAINING_MODULES[index + 1]?.slug ?? null;
  const score = scoreTrainingCheck(content, answers);
  // Review after training: score shown, nothing recorded.
  if (tutorProfile.applicationStatus !== "TRAINING_REQUIRED") return { ok: true, ...score, allDone: true, nextSlug };

  const rows = await db.trainingModule.findMany({ where: { slug: { in: TRAINING_MODULES.map((m) => trainingDbSlug(m.slug)) } }, select: { id: true, slug: true } });
  const idBySlug = new Map(rows.map((r) => [r.slug, r.id]));
  const moduleId = idBySlug.get(trainingDbSlug(slug));
  if (!moduleId) return { ok: false, error: "unknownModule" };

  // Sequential: every earlier module must already be complete.
  const earlierIds = TRAINING_MODULES.slice(0, index).map((m) => idBySlug.get(trainingDbSlug(m.slug))).filter((id): id is string => Boolean(id));
  const completedEarlier = await db.tutorTrainingProgress.count({ where: { tutorProfileId: tutorProfile.id, trainingModuleId: { in: earlierIds }, completedAt: { not: null } } });
  if (completedEarlier < earlierIds.length) return { ok: false, error: "locked" };

  if (!score.passed) return { ok: true, ...score, allDone: false, nextSlug };

  await acknowledgeTrainingModule(tutorProfile.id, moduleId);
  const completedAll = await db.tutorTrainingProgress.count({ where: { tutorProfileId: tutorProfile.id, trainingModuleId: { in: [...idBySlug.values()] }, completedAt: { not: null } } });
  const allDone = completedAll >= idBySlug.size;
  if (allDone) {
    try {
      await completeTraining(tutorProfile.id, tutorProfile.userId);
    } catch {
      // Already advanced — safe to ignore.
    }
  }
  revalidatePath("/tutor/training");
  revalidatePath("/tutor/dashboard");
  return { ok: true, ...score, allDone, nextSlug };
}
