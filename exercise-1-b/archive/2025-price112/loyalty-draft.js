// Szkic PRICE-112 (2025): rabat z konfiguracji zamiast stałych w legacy.js.
import { readFileSync } from 'node:fs';

export function loadDiscountSettings() {
  return JSON.parse(readFileSync(new URL('../../config/discounts.json', import.meta.url), 'utf8')).loyalty;
}

export function loyaltyDiscount(rows, customer, settings = loadDiscountSettings()) {
  if (customer.completedOrders < settings.minCompletedOrders) return 0;
  const base = rows
    .filter(row => !settings.excludeSale || !row.sale)
    .reduce((sum, row) => sum + row.priceCents * row.quantity, 0);
  return Math.round(base * settings.rate);
}
