import { loadShopConfig } from './config.js';
export function shippingFor(amountCents) {
  const config = loadShopConfig();
  return amountCents >= config.freeShippingFromCents ? 0 : config.shippingCents;
}
