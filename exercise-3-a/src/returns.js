import { daysSince } from './utils/dates.js';

const RETURN_WINDOW_DAYS = 30;

const refused = reason => ({ eligible: false, reason, refundCents: 0 });

export function evaluateReturn(order, requestedAt) {
  if (order.status !== 'delivered') return refused('not-delivered');
  const day = daysSince(order.deliveredAt, requestedAt);
  if (day < 0) return refused('before-delivery');
  if (day > RETURN_WINDOW_DAYS) return refused('too-late');
  return { eligible: true, reason: 'accepted', refundCents: order.itemsCents - order.refundedItemsCents };
}
