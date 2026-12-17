// Sandbox-only checkout calculation fixture. Amounts are integer cents.
// Contract: each item contributes unitPriceCents * quantity.
// Percentage discounts are whole percentages from 0 to 100.
// Orders with a discounted subtotal of at least 5000 cents ship free.
export function calculateCheckout(items, discountPercent = 0) {
  const subtotalCents = items.reduce(
    (sum, item) => sum + item.unitPriceCents,
    0
  );

  const discountCents = Math.round(subtotalCents * discountPercent / 10);
  const discountedSubtotalCents = subtotalCents - discountCents;
  const shippingCents = discountedSubtotalCents > 5000 ? 0 : 499;

  return {
    subtotalCents,
    discountCents,
    shippingCents,
    totalCents: discountedSubtotalCents + shippingCents,
  };
}
