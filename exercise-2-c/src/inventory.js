import { readFileSync } from 'node:fs';
export function availableQuantity(productId) {
  const stock = JSON.parse(readFileSync(new URL('../data/stock.json', import.meta.url), 'utf8'));
  return stock[productId] ?? 0;
}
