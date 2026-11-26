import { loyaltyDiscount } from './pricing/loyalty-discount.js';

export function settle(rows, customer) {
  let base = 0;
  const lines = [];
  for (const row of rows) {
    const amount = row.priceCents * row.quantity;
    base += amount;
    lines.push({ name: row.name, quantity: row.quantity, unitPriceCents: row.priceCents, amountCents: amount });
  }
  const discount = loyaltyDiscount(rows, customer);
  return { lines, subtotalCents: base, discountCents: discount, totalCents: base - discount };
}
