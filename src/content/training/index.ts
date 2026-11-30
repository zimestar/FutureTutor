import { module00, module01 } from "./modules01";
import { module02, module03 } from "./modules23";
import { module04, module05, module06 } from "./modules456";
import type { TrainingModuleContent } from "./types";

export * from "./types";

/** TUTOR-TRAINING2 — the seven modules, in order. Slugs match TrainingModule rows (training-v2-*). */
export const TRAINING_MODULES: TrainingModuleContent[] = [module00, module01, module02, module03, module04, module05, module06];

export const TRAINING_SLUG_PREFIX = "training-v2-";

export function trainingDbSlug(slug: string): string {
  return `${TRAINING_SLUG_PREFIX}${slug}`;
}

export function findTrainingModule(slug: string): TrainingModuleContent | undefined {
  return TRAINING_MODULES.find((m) => m.slug === slug);
}

/** Server-side scoring of a module check: answers are choice indexes keyed by question id. */
export function scoreTrainingCheck(module: TrainingModuleContent, answers: Record<string, number>): { correct: number; total: number; passed: boolean } {
  const total = module.check.length;
  const correct = module.check.filter((q) => q.choices[answers[q.id]]?.correct === true).length;
  const passed = total === 0 || (correct / total) * 100 >= module.passPercent;
  return { correct, total, passed };
}
