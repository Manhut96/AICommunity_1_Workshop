// Kupony rabatowe (2024), wyłączone po kampanii.
const COUPONS = {
  WIOSNA10: { type: 'percent', value: 10 },
  BUTY50: { type: 'amount', valueCents: 5000, minSubtotalCents: 30000 },
  STALY15: { type: 'percent', value: 15, minCompletedOrders: 5 }
};

export function couponDiscount(code, subtotalCents, customer) {
  const coupon = COUPONS[code];
  if (!coupon) return 0;
  if (coupon.minCompletedOrders && customer.completedOrders < coupon.minCompletedOrders) return 0;
  if (coupon.minSubtotalCents && subtotalCents < coupon.minSubtotalCents) return 0;
  if (coupon.type === 'percent') return Math.round(subtotalCents * coupon.value / 100);
  return Math.min(subtotalCents, coupon.valueCents);
}
