import test from 'node:test';
import assert from 'node:assert/strict';
import { quote } from '../src/checkout.js';
test('Wycena uwzględnia ceny z katalogu i liczbę sztuk', () => {
  const result = quote([{ productId: 'runner', quantity: 2 }], { completedOrders: 0 });
  assert.deepEqual(result.lines, [{ name: 'Cloud Runner', quantity: 2, unitPriceCents: 19999, amountCents: 39998 }]);
  assert.deepEqual([result.subtotalCents, result.discountCents, result.totalCents], [39998, 0, 39998]);
});
test('Rabat lojalnościowy pomija produkty z wyprzedaży', () => {
  const result = quote([{ productId: 'runner', quantity: 1 }, { productId: 'boot', quantity: 1 }], { completedOrders: 3 });
  assert.deepEqual([result.subtotalCents, result.discountCents, result.totalCents], [44899, 2000, 42899]);
});
test('Koszyk odrzuca więcej sztuk, niż jest w magazynie', () => {
  assert.throws(() => quote([{ productId: 'boot', quantity: 4 }], { completedOrders: 0 }), /Brak wystarczającej liczby sztuk/);
});
