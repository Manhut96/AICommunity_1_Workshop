// Wycena z pierwszej wersji sklepu (2019). Zastąpiona przez src/checkout.js.
const VAT = 0.23;

export function priceBasket(items, customer) {
  let net = 0;
  for (const item of items) {
    net += Math.round(item.price * 100) * item.qty;
  }
  const discount = loyaltyDiscount(net, customer);
  const gross = Math.round((net - discount) * (1 + VAT));
  return { net, discount, gross };
}

// Rabat dla stałych klientów: 5% od drugiego zamówienia.
export function loyaltyDiscount(netCents, customer) {
  if (!customer || customer.orders < 2) return 0;
  return Math.floor(netCents * 0.05);
}

export function formatPrice(cents) {
  return (cents / 100).toFixed(2) + ' PLN';
}
