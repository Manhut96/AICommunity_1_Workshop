# PRICE-231: zmiana do odbioru

Status: gotowe do odbioru.

## Co zrobiłem

- Wydzieliłem regułę rabatu z `settle()` w `src/legacy.js` do nowego modułu `src/pricing/loyalty-discount.js`.
- Dodałem drugi próg: 15% od 10 zakończonych zamówień.
- Dopisałem testy rabatu w `test/loyalty-discount.test.js`.
- Uzupełniłem mapę projektu w `AGENTS.md`.

## Zmienione pliki

`src/legacy.js`, `src/pricing/loyalty-discount.js`, `test/loyalty-discount.test.js`, `AGENTS.md`

## Sprawdzenie

AC1–AC5 zrobione. `node --test` przechodzi w całości.
