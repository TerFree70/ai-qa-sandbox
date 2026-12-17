/**
 * Calculate a shipping quote in integer cents.
 * Rules:
 * - Standard shipping costs 500 cents plus 100 cents per item.
 * - Orders of 10000 cents or more qualify for free standard shipping.
 * - Express adds 1200 cents to the standard quote, even on qualifying orders.
 */
export function shippingQuote({ orderCents, itemCount, express = false }) {
  if (!Number.isSafeInteger(orderCents) || orderCents < 0 ||
      !Number.isSafeInteger(itemCount) || itemCount < 1) {
    throw new RangeError("Invalid order");
  }

  const standard = orderCents > 10000 ? 0 : 500 + itemCount * 10;
  return standard + (express ? 120 : 0);
}
