import test from 'node:test';
import assert from 'node:assert/strict';
import { loyaltyDiscount, loyaltyRate } from '../src/pricing/loyalty-discount.js';

const item = (priceCents, extra = {}) => ({ priceCents, quantity: 1, sale: false, ...extra });

test('Stały klient od trzech zamówień dostaje 10% rabatu', () => {
  assert.equal(loyaltyDiscount([item(10000)], { completedOrders: 3 }), 1000);
});
test('Od dziesięciu zamówień rabat rośnie do 15%', () => {
  assert.equal(loyaltyRate(12), 0.15);
});
test('Poniżej trzech zamówień rabatu nie ma', () => {
  for (const completedOrders of [0, 2]) {
    assert.equal(loyaltyDiscount([item(10000)], { completedOrders }), 0);
  }
});
test('Rabat pomija pozycje z wyprzedaży', () => {
  assert.equal(loyaltyDiscount([item(10000), item(5000, { sale: true })], { completedOrders: 3 }), 1000);
});
test('Rabat zaokrąglamy raz, po zsumowaniu podstawy', () => {
  assert.equal(loyaltyDiscount([item(3335), item(3335), item(3335)], { completedOrders: 3 }), 1001);
});
