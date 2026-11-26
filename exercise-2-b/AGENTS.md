# Instrukcje do projektu

## Projekt

Sklep z obuwiem uruchamiany w terminalu. Działa bez serwera WWW, bazy danych i interfejsu graficznego. Kwoty liczymy w pełnych groszach.

## Architektura

- Wycena koszyka: `src/checkout.js` → `src/basket.js` (katalog i magazyn z `data/`) → `src/legacy.js` (wycena pozycji) i `src/pricing/` (reguły rabatu) → `src/shipping.js` (dostawa). `src/report.js` tylko formatuje paragon.
- Ustawienia sklepu są w jednym pliku, `config/shop.json`, i czyta je wyłącznie `src/config.js`.
- `src/orders.js` odczytuje zapisane zamówienia z `data/orders.json`.
- Martwy kod: `src/promotions/`, `src/utils/price.js`, `config/discounts.json` i `archive/`. Nikt ich nie importuje i nie wpływają na działanie sklepu.

## Standardy

- Nowe ustawienia dopisujemy do `config/shop.json` i odczytujemy przez `src/config.js`. Nie dodajemy innych plików konfiguracji.
- Martwego kodu nie podłączamy i nie rozwijamy.
- Każda zmiana reguły wyceny ma test w `test/`.
- `node demo.js` wyświetla paragon klienta z trzema wcześniejszymi zamówieniami, a `node demo.js 2` ten sam zakup po dwóch zamówieniach. Testy uruchamia `node --test`.

Odpowiadając na pytania o projekt, wskazuj konkretne funkcje i testy. Zaznacz, co wynika z kodu, a co jest przypuszczeniem. Podczas przeglądu pozostaw pliki bez zmian.
