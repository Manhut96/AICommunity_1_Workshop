// Program lojalnościowy v2 (2021, po reklamacjach): bez rabatu na wyprzedaż.
import { loyaltyRate } from './loyalty-v1.js';

export function loyaltyDiscount(rows, customer) {
  const rate = loyaltyRate(customer.completedOrders);
  const base = rows
    .filter(row => !row.sale)
    .reduce((sum, row) => sum + row.priceCents * row.quantity, 0);
  const discount = Math.round(base * rate);
  const cap = 10000;
  return Math.min(discount, cap);
}

export function describeLoyalty(customer) {
  const rate = loyaltyRate(customer.completedOrders);
  if (rate === 0) return 'Brak rabatu lojalnościowego';
  return `Rabat lojalnościowy ${Math.round(rate * 100)}%`;
}
