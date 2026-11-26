import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateReturn } from '../src/returns.js';

const order = {
  status: 'delivered',
  deliveredAt: '2026-04-01',
  itemsCents: 20000,
  discountCents: 0,
  shippingCents: 1500,
  totalCents: 21500,
  refundedItemsCents: 0
};

test('Zwrot w terminie jest przyjmowany', () => {
  assert.deepEqual(evaluateReturn(order, '2026-04-11'), { eligible: true, reason: 'accepted', refundCents: 20000 });
});
test('Zwrot po terminie jest odrzucany', () => {
  assert.equal(evaluateReturn(order, '2026-05-15').reason, 'too-late');
});
test('Wniosek przed doręczeniem jest odrzucany', () => {
  assert.equal(evaluateReturn(order, '2026-03-25').reason, 'before-delivery');
});
test('Niedoręczone zamówienie nie podlega zwrotowi', () => {
  assert.equal(evaluateReturn({ ...order, status: 'shipped', deliveredAt: null }, '2026-04-11').reason, 'not-delivered');
});
