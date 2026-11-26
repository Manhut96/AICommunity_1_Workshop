export function loyaltyRate(completedOrders) {
  if (completedOrders >= 10) return 0.15;
  if (completedOrders >= 3) return 0.1;
  return 0;
}

export function discountBase(rows) {
  return rows.filter(row => !row.sale).reduce((sum, row) => sum + row.priceCents, 0);
}

export function loyaltyDiscount(rows, customer) {
  return Math.round(discountBase(rows) * loyaltyRate(customer.completedOrders));
}
