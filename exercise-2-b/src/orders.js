import { readFileSync } from 'node:fs';
export function loadOrders() {
  return JSON.parse(readFileSync(new URL('../data/orders.json', import.meta.url), 'utf8'));
}
export function findOrder(id) {
  const order = loadOrders().find(item => item.id === id);
  if (!order) throw new Error(`Nieznane zamówienie: ${id}`);
  return order;
}
