/** RATINGS1 — public stars appear only with enough published ratings to mean something. */
export const PUBLIC_RATING_MIN_REVIEWS = 3;

export function hasPublicRating(tutor: { reviewCount: number }): boolean {
  return tutor.reviewCount >= PUBLIC_RATING_MIN_REVIEWS;
}
