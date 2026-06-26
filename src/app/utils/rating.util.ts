const MIN_RATING = 9.5;
const MAX_RATING = 10;
const RATING_STEP = 0.1;

export function calculateStars(order: number): number {
  if (order <= 3) return 5;
  if (order <= 7) return 4.5;
  return 4;
}

export function calculateRating(order: number, _isMobile = false): number {
  const stepIndex = Math.max(0, order - 1);
  const rating = MAX_RATING - stepIndex * RATING_STEP;
  return Math.max(MIN_RATING, Number(rating.toFixed(1)));
}
