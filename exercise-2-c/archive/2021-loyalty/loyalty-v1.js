// Program lojalnościowy v1 (2021): progi zależne od liczby zamówień.
const TIERS = [
  { minOrders: 10, rate: 0.2 },
  { minOrders: 5, rate: 0.15 },
  { minOrders: 2, rate: 0.05 }
];

export function loyaltyRate(completedOrders) {
  const tier = TIERS.find(t => completedOrders >= t.minOrders);
  return tier ? tier.rate : 0;
}

export function loyaltyDiscount(rows, customer) {
  const rate = loyaltyRate(customer.completedOrders);
  let discount = 0;
  for (const row of rows) {
    discount += Math.round(row.priceCents * row.quantity * rate);
  }
  return discount;
}
