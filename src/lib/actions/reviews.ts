"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { hasAdminPermission } from "@/lib/adminPermission";
import { ReviewNotAllowedError, setTutorReviewStatus, submitTutorReview } from "@/services/tutorReviews";

export type ReviewActionState = { ok?: boolean; error?: string; rating?: number } | undefined;

/** RATINGS1 — a parent (or self-managed student) rates a completed session. */
export async function submitReviewAction(_prev: ReviewActionState, formData: FormData): Promise<ReviewActionState> {
  const session = await auth();
  const user = session?.user;
  if (!user || (user.role !== "PARENT" && user.role !== "STUDENT")) return { error: "not_authorized" };

  const bookingId = formData.get("bookingId");
  const rating = Number(formData.get("rating"));
  const comment = formData.get("comment");
  if (typeof bookingId !== "string" || !bookingId) return { error: "not_found" };

  try {
    await submitTutorReview({ actorUserId: user.id, bookingId, rating, comment: typeof comment === "string" ? comment : null });
  } catch (error) {
    if (error instanceof ReviewNotAllowedError) return { error: error.reason };
    console.error("[reviews] submit failed", error);
    return { error: "generic" };
  }
  revalidatePath("/[locale]/dashboard", "layout");
  return { ok: true, rating };
}

/** RATINGS1 — admin hides or re-publishes a review. */
export async function setReviewStatusAction(formData: FormData): Promise<void> {
  const session = await auth();
  const user = session?.user;
  if (!user || !(await hasAdminPermission(user, "ADMIN_TUTORS_REVIEW"))) return;
  const reviewId = formData.get("reviewId");
  const status = formData.get("status");
  if (typeof reviewId !== "string" || (status !== "HIDDEN" && status !== "PUBLISHED")) return;
  await setTutorReviewStatus({ adminUserId: user.id, reviewId, status });
  revalidatePath("/[locale]/admin", "layout");
}
