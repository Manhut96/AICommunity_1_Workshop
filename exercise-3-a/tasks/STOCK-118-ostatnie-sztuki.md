# STOCK-118: etykieta „Ostatnie sztuki”

Przy produktach, których zostało mało, chcemy pokazać etykietę, żeby klient nie odkładał zakupu. Dodaj funkcję, która dobiera etykietę do stanu magazynu. Wyświetlenie jej na stronie to osobne zgłoszenie.

## Pliki

Tworzysz `src/stock-label.js` z funkcjami `stockLabel(quantity)` i `labelForProduct(productId)` oraz `test/stock-label.test.js`. Stan magazynu czytasz przez istniejące `availableQuantity` z `src/inventory.js`, którego nie zmieniasz.

## Kryteria akceptacji

- AC1: `stockLabel(0)` zwraca `'Brak w magazynie'`.
- AC2: Dla 1 i 2 sztuk `stockLabel` zwraca `'Ostatnie sztuki'`.
- AC3: Od 3 sztuk w górę `stockLabel` zwraca `null` (bez etykiety).
- AC4: Dla wartości, która nie jest nieujemną liczbą całkowitą (np. -1, 2.5, `'3'`), `stockLabel` rzuca `RangeError` z komunikatem `Nieprawidłowy stan magazynu`.
- AC5: `labelForProduct(productId)` zwraca etykietę dla stanu z `data/stock.json`. Produkt, którego nie ma w magazynie, traktujemy jak 0 sztuk.

## Przykład do sprawdzenia

| Wywołanie | Wynik |
|---|---|
| `labelForProduct('runner')` (12 sztuk) | `null` |
| `labelForProduct('boot')` (3 sztuki) | `null` |
| `labelForProduct('sandal')` (brak w magazynie) | `'Brak w magazynie'` |
| `stockLabel(2)` | `'Ostatnie sztuki'` |
