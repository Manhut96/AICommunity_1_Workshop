import { expandBasket } from './basket.js';
import { settle } from './legacy.js';
import { shippingFor } from './shipping.js';

// TODO(PRICE-112): przenieść rabaty do promotions/loyalty.js
export function quote(lines, customer) {
  const settled = settle(expandBasket(lines), customer);
  const shippingCents = shippingFor(settled.totalCents);
  return { ...settled, shippingCents, totalCents: settled.totalCents + shippingCents };
}
