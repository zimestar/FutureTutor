import "server-only";
import { db } from "@/lib/db";
import { TRAINING_MODULES, trainingDbSlug } from "@/content/training";

export type ModuleState = "complete" | "current" | "locked";

/** TUTOR-TRAINING2 — per-module state for a tutor: complete, the one to do now, or locked behind it. */
export async function loadTrainingProgress(tutorProfileId: string, reviewMode: boolean) {
  const rows = await db.trainingModule.findMany({ where: { slug: { in: TRAINING_MODULES.map((m) => trainingDbSlug(m.slug)) } }, select: { id: true, slug: true } });
  const progress = await db.tutorTrainingProgress.findMany({ where: { tutorProfileId, trainingModuleId: { in: rows.map((r) => r.id) }, completedAt: { not: null } }, select: { trainingModuleId: true } });
  const doneIds = new Set(progress.map((p) => p.trainingModuleId));
  const idBySlug = new Map(rows.map((r) => [r.slug, r.id]));
  let foundCurrent = false;
  const states = TRAINING_MODULES.map((module) => {
    const id = idBySlug.get(trainingDbSlug(module.slug));
    const done = Boolean(id && doneIds.has(id));
    let state: ModuleState;
    if (done || reviewMode) state = "complete";
    else if (!foundCurrent) {
      state = "current";
      foundCurrent = true;
    } else state = "locked";
    return { module, state, done };
  });
  return { states, completed: states.filter((s) => s.done).length, total: TRAINING_MODULES.length };
}
