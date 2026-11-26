# Zadanie PRICE-231: progi rabatu lojalnościowego

Stali klienci sklepu z butami dostają dziś 10% rabatu od trzeciego zamówienia. Dodajemy drugi próg dla najwierniejszych klientów. Regułę rabatu wydzielamy z `src/legacy.js` do osobnego modułu, a reszta wyceny i paragonu działa bez zmian. Zweryfikuj oddaną implementację, bez wprowadzania poprawek.

## Dane i zakres

Pozycje koszyka mają `priceCents` (nieujemna całkowita cena jednostkowa w groszach), `quantity` (dodatnia liczba całkowita) i `sale` (flaga wyprzedaży). `completedOrders` to nieujemna liczba całkowita wcześniejszych zakończonych zamówień; bieżący zakup nie jest do niej wliczony. Pomijamy kupony i podatki. Dostawa liczy się jak dotąd.

## Kryteria akceptacji

- AC1: Przy 3–9 wcześniejszych zakończonych zamówieniach klient otrzymuje 10% rabatu od podstawy rabatu. Próg obejmuje dokładnie 3 zamówienia.
- AC2: Przy co najmniej 10 wcześniejszych zakończonych zamówieniach klient otrzymuje 15% rabatu od podstawy rabatu. Próg obejmuje dokładnie 10 zamówień.
- AC3: Podstawa rabatu obejmuje wyłącznie pozycje z `sale: false`, z uwzględnieniem liczby sztuk, tak jak dotychczas. Pozycje `sale: true` wchodzą do sumy koszyka, ale nie do podstawy. Koszyk samych produktów z wyprzedaży ma rabat 0.
- AC4: Rabat zaokrąglamy do pełnego grosza dopiero po zsumowaniu podstawy, metodą `Math.round`. Przykład: podstawa 10005 groszy przy 10% daje 1001 groszy rabatu.
- AC5: Przy mniej niż 3 wcześniejszych zakończonych zamówieniach rabat wynosi 0 groszy.

Wynik wyceny zawiera jak dotąd `subtotalCents` (suma całego koszyka), `discountCents`, `shippingCents` i `totalCents`.
