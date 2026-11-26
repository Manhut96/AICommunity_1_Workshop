import { priceBasket, formatPrice } from './pricing.js';

export function printReceipt(items, customer) {
  const result = priceBasket(items, customer);
  const lines = items.map(item => `${item.name} x${item.qty}`);
  lines.push('Netto: ' + formatPrice(result.net));
  if (result.discount > 0) lines.push('Rabat stałego klienta: -' + formatPrice(result.discount));
  lines.push('Brutto: ' + formatPrice(result.gross));
  return lines.join('
');
}
