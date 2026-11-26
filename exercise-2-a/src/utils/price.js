export function applyLoyalty(totalCents, completedOrders) {
  return completedOrders >= 5 ? Math.round(totalCents * 0.85) : totalCents;
}

export function percentOf(cents, percent) {
  return Math.round(cents * percent / 100);
}
