import { money } from './money.js';

export function describeQuote(quote, customer) {
  const rows = quote.lines.map(line =>
    `${line.name.padEnd(14)}${String(line.quantity).padStart(6)}${money(line.unitPriceCents).padStart(14)}${money(line.amountCents).padStart(14)}`);
  const total = (label, cents) => label.padEnd(34) + money(cents).padStart(14);
  return [
    'PARAGON - sklep z butami',
    `Wcześniejsze zamówienia klienta: ${customer.completedOrders}`,
    '',
    'Produkt'.padEnd(14) + 'Ilość'.padStart(6) + 'Cena jedn.'.padStart(14) + 'Wartość'.padStart(14),
    ...rows,
    '-'.repeat(48),
    total('Suma', quote.subtotalCents),
    total('Rabat', -quote.discountCents),
    total('Dostawa', quote.shippingCents),
    total('Do zapłaty', quote.totalCents)
  ].join('\n');
}
