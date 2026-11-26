# RET-208: kwota zwrotu po rabacie

Obsługa zwrotów działa w `src/returns.js`. Reklamacje pokazały, że przy zwrocie zamówienia z rabatem lojalnościowym sklep oddaje klientowi więcej, niż klient zapłacił. Popraw wyliczanie kwoty zwrotu.

`evaluateReturn(order, requestedAt)` dostaje zapisane zamówienie w takim kształcie jak w `data/orders.json` i datę wniosku w formacie `YYYY-MM-DD`. Kwoty są nieujemnymi liczbami całkowitymi w groszach. Zamówienie ma jeden zbiorczy zwrot pozostałej kwoty za produkty.

## Pliki

Zmieniasz tylko `src/returns.js` i `test/returns.test.js`.

## Kryteria akceptacji

- AC1 (bez zmian): Zwrot jest dozwolony wyłącznie dla `status: 'delivered'`. Inne statusy zwracają `{ eligible: false, reason: 'not-delivered', refundCents: 0 }`.
- AC2 (bez zmian): Okno zwrotu obejmuje dzień doręczenia (dzień 0) i dzień 30 włącznie, liczone jako różnica dat kalendarzowych w UTC. Dzień 31 i późniejsze zwracają `{ eligible: false, reason: 'too-late', refundCents: 0 }`.
- AC3 (bez zmian): Wniosek z datą przed doręczeniem zwraca `{ eligible: false, reason: 'before-delivery', refundCents: 0 }`. Nie używamy bieżącego zegara.
- AC4 (zmiana): Dozwolony zwrot daje `{ eligible: true, reason: 'accepted', refundCents }`. Oddajemy to, co klient zapłacił za produkty (`itemsCents - discountCents`), pomniejszone o to, co już mu za produkty zwróciliśmy (`refundedItemsCents`). Dostawy nie zwracamy. Kwota nigdy nie jest ujemna, a przy kwocie 0 zwrot nadal jest dozwolony.

Przy kilku przyczynach odmowy pierwszeństwo ma status (AC1), potem data przed doręczeniem (AC3), potem przekroczenie okna (AC2).

## Przykład do sprawdzenia

Zamówienia z `data/orders.json`, wniosek z `2026-04-13`:

| Zamówienie | Produkty | Rabat | Już zwrócono | Oczekiwany zwrot |
|---|---:|---:|---:|---:|
| `Z-1044` | 399,98 zł | 40,00 zł | 0,00 zł | 359,98 zł |
| `Z-1042` | 199,99 zł | 20,00 zł | 50,00 zł | 129,99 zł |
