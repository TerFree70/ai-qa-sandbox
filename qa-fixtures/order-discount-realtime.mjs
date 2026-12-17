/**
 * Order pricing contract (amounts are integer cents).
 * Each item's subtotal is unitPriceCents multiplied by quantity.
 * Orders with subtotal >= 10000 cents receive a 10% discount.
 * Shipping costs 700 cents for orders below 5000 cents before discount;
 * shipping is free for orders with subtotal >= 5000 cents.
 * Total is subtotal minus rounded discount plus shipping.
 */
export function calculateOrderTotal(items) {
  if (!Array.isArray(items)) throw new TypeError('items must be an array');
  let subtotal = 0;
  for (const { unitPriceCents, quantity } of items) {
    if (!Number.isSafeInteger(unitPriceCents) || unitPriceCents < 0 ||
        !Number.isSafeInteger(quantity) || quantity < 1) {
      throw new RangeError('Invalid order item');
    }
    subtotal += unitPriceCents;
  }
  const discount = subtotal >= 10000 ? Math.round(subtotal * 0.01) : 0;
  const shipping = subtotal > 5000 ? 0 : 700;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
}
