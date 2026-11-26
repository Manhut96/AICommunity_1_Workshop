import { readFileSync } from 'node:fs';

const settings = JSON.parse(readFileSync(new URL('../../config/discounts.json', import.meta.url), 'utf8')).loyalty;

export function loyaltyDiscount(rows, customer) {
  if (customer.completedOrders < settings.minCompletedOrders) return 0;
  const base = rows
    .filter(row => !settings.excludeSale || !row.sale)
    .reduce((sum, row) => sum + row.priceCents * row.quantity, 0);
  return Math.round(base * settings.rate);
}
