# SHOE-301: filtr rozmiaru

Klienci chcą widzieć tylko buty w swoim rozmiarze. Dodaj funkcję, która filtruje listę produktów po rozmiarze. Podłączenie jej do interfejsu to osobne zgłoszenie.

## Pliki

Tworzysz `src/filters/size-filter.js` z funkcją `filterBySize(products, size)` oraz `test/size-filter.test.js`. Innych plików nie zmieniasz.

## Kryteria akceptacji

- AC1: `filterBySize(products, size)` zwraca nową tablicę produktów, których pole `sizes` zawiera `size`, w tej samej kolejności co na wejściu. Tablica wejściowa się nie zmienia.
- AC2: Sklep obsługuje rozmiary EU od 36 do 47 włącznie, tylko liczby całkowite. Dla każdej innej wartości (np. 35, 48, 42.5, `'42'`) funkcja rzuca `RangeError` z komunikatem `Nieobsługiwany rozmiar`.
- AC3: Produkt bez pola `sizes` albo z pustą listą nie pasuje do żadnego rozmiaru.
- AC4: Rozmiar, którego nie ma żaden produkt, daje pustą tablicę, a nie błąd.

## Przykład do sprawdzenia

Dla produktów z `data/products.json`:

| Rozmiar | Wynik |
|---:|---|
| 36 | `Cloud Runner` |
| 42 | `Cloud Runner`, `Trail Boot` |
| 47 | `Trail Boot` |
| 48 | `RangeError: Nieobsługiwany rozmiar` |
