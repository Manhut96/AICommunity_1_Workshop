// Próba przepisania wyceny (2023), porzucona przed wdrożeniem.
import { readFileSync } from 'node:fs';

const rules = JSON.parse(readFileSync(new URL('./rules.json', import.meta.url), 'utf8'));

export function quote(lines, customer) {
  const subtotalCents = lines.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
  const discountCents = discountFor(lines, customer);
  const shippingCents = subtotalCents - discountCents >= rules.freeShippingFromCents ? 0 : rules.shippingCents;
  return { subtotalCents, discountCents, shippingCents, totalCents: subtotalCents - discountCents + shippingCents };
}

function discountFor(lines, customer) {
  if (customer.completedOrders < rules.loyalty.minCompletedOrders) return 0;
  const base = lines.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
  return Math.round(base * rules.loyalty.rate);
}
