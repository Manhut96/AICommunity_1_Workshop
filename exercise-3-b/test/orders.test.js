import test from 'node:test';
import assert from 'node:assert/strict';
import { findOrder } from '../src/orders.js';
test('Zamówienie można odnaleźć po numerze', () => {
  assert.equal(findOrder('Z-1042').status, 'delivered');
});
test('Nieznany numer zamówienia zgłasza błąd', () => {
  assert.throws(() => findOrder('Z-0000'), /Nieznane zamówienie/);
});
