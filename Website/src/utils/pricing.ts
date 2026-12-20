export function formatPrice(price: number | null): string {
  if (price === null || Number.isNaN(price)) {
    return 'To be confirmed';
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

export function formatPerMeal(totalPrice: number | null, mealsCount: number): string | null {
  if (totalPrice === null || mealsCount <= 0 || Number.isNaN(totalPrice)) {
    return null;
  }
  const perMeal = totalPrice / mealsCount;
  return `₹${perMeal.toFixed(2)} / meal`;
}
