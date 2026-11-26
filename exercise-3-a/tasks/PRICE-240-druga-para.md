# PRICE-240: druga para 30% taniej

Na wiosnę marketing chce promocji „druga para 30% taniej”. Dodaj funkcję, która liczy rabat z tej promocji dla koszyka. Podłączenie jej do wyceny i paragonu to osobne zgłoszenie, więc `src/legacy.js` i `src/checkout.js` zostają bez zmian.

## Pliki

Tworzysz `src/pricing/second-pair.js` z funkcją `secondPairDiscount(rows)` oraz `test/second-pair.test.js`. Innych plików nie zmieniasz.

## Dane

`rows` to pozycje koszyka: `priceCents` (cena jednej sztuki w groszach, nieujemna liczba całkowita), `quantity` (dodatnia liczba całkowita) i `sale` (flaga wyprzedaży). Funkcja zwraca rabat w groszach.

## Kryteria akceptacji

- AC1: Promocja obejmuje tylko pozycje z `sale: false`. Każda sztuka liczy się osobno, także gdy pozycja ma `quantity` większe niż 1.
- AC2: Sztuki objęte promocją układamy od najdroższej do najtańszej i łączymy w pary po kolei: pierwsza z drugą, trzecia z czwartą i tak dalej. W każdej parze tańsza sztuka dostaje 30% rabatu. Ostatnia sztuka bez pary nie dostaje rabatu.
- AC3: Rabaty ze wszystkich par sumujemy i dopiero sumę zaokrąglamy do pełnego grosza metodą `Math.round`.
- AC4: Koszyk z mniej niż dwiema sztukami objętymi promocją ma rabat 0.

## Przykład do sprawdzenia

| Koszyk | Rabat |
|---|---:|
| 2 × Cloud Runner po 199,99 zł | 60,00 zł |
| 3 × Cloud Runner po 199,99 zł | 60,00 zł |
| 1 × Cloud Runner i 1 × Trail Boot (wyprzedaż) | 0,00 zł |
| 1 × 300,00 zł, 2 × 200,00 zł, 1 × 100,00 zł | 90,00 zł |
