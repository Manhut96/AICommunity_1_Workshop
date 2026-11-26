import test from 'node:test';
import assert from 'node:assert/strict';
import { shippingFor } from '../src/shipping.js';
test('Dostawa jest płatna poniżej progu darmowej dostawy', () => {
  assert.equal(shippingFor(29999), 1500);
});
test('Dostawa jest darmowa od progu', () => {
  assert.equal(shippingFor(30000), 0);
});
