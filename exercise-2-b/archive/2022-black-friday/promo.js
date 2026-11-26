// Black Friday 2022: rabat 20% na wszystko, łączony z rabatem lojalnościowym.
const PROMO_START = '2022-11-25';
const PROMO_END = '2022-11-28';

export function isPromoDay(date) {
  return date >= PROMO_START && date <= PROMO_END;
}

export function blackFridayDiscount(subtotalCents, date) {
  if (!isPromoDay(date)) return 0;
  return Math.round(subtotalCents * 0.2);
}

export function combinedDiscount(subtotalCents, loyaltyCents, date) {
  const promo = blackFridayDiscount(subtotalCents, date);
  return Math.min(subtotalCents, promo + loyaltyCents);
}
