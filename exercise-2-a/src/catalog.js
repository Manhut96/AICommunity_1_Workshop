import { readFileSync } from 'node:fs';
export function loadProducts() {
  return JSON.parse(readFileSync(new URL('../data/products.json', import.meta.url), 'utf8'));
}
