import { readFileSync } from 'node:fs';
export function loadShopConfig() {
  return JSON.parse(readFileSync(new URL('../config/shop.json', import.meta.url), 'utf8'));
}
