import test from 'node:test';
import assert from 'node:assert/strict';
import { describeQuote } from '../src/report.js';
test('Paragon pokazuje rabat jako kwotę ujemną', () => {
  const text = describeQuote({ lines: [], subtotalCents: 10000, discountCents: 1000, shippingCents: 0, totalCents: 9000 }, { completedOrders: 3 });
  assert.match(text, /Rabat\s+-10,00 zł/);
  assert.match(text, /Do zapłaty\s+90,00 zł/);
});
