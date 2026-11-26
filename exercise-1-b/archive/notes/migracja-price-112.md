# PRICE-112: plan migracji rabatów

1. Przenieść regułę rabatu z `src/legacy.js` do `src/promotions/loyalty.js`.
2. Czytać próg i stawkę z `config/discounts.json`.
3. Usunąć stałe z `settle()`.
4. Zaktualizować testy wyceny.

Status: w toku.
