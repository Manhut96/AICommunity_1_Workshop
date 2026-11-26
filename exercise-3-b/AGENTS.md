# Instrukcje do projektu

## Projekt

Sklep z obuwiem uruchamiany w terminalu. Działa bez serwera WWW, bazy danych i interfejsu graficznego. Kwoty liczymy w pełnych groszach.

## Architektura

- Wycena koszyka: `src/checkout.js` → `src/basket.js` (katalog i magazyn z `data/`) → `src/legacy.js` (reguły rabatu) → `src/shipping.js` (dostawa). `src/report.js` tylko formatuje paragon.
- Ustawienia sklepu są w jednym pliku, `config/shop.json`, i czyta je wyłącznie `src/config.js`.
- `src/orders.js` odczytuje zapisane zamówienia z `data/orders.json`.
- `src/returns.js` ocenia wnioski o zwrot, a `src/utils/dates.js` liczy dni między datami.
- Martwy kod: `src/promotions/`, `src/utils/price.js`, `config/discounts.json` i `archive/`. Nikt ich nie importuje i nie wpływają na działanie sklepu.

## Standardy

- Nowe ustawienia dopisujemy do `config/shop.json` i odczytujemy przez `src/config.js`. Nie dodajemy innych plików konfiguracji.
- Martwego kodu nie podłączamy i nie rozwijamy.
- Każda zmiana reguły wyceny ma test w `test/`.
- `node demo.js` wyświetla paragon klienta z trzema wcześniejszymi zamówieniami, a `node demo.js 2` ten sam zakup po dwóch zamówieniach. Testy uruchamia `node --test`.

## Sposób pracy

Pracuj według `WORKFLOW.md`. Zgłoszenia w `tasks/` są od siebie niezależne. Każde ma sekcję „Pliki”, która mówi, co wolno zmienić. Stałe ze zgłoszeń (progi, stawki, zakresy) trzymamy w module zgłoszenia, a `config/shop.json` zmieniamy tylko wtedy, gdy zgłoszenie o to prosi. Przed edycją kodu poczekaj, aż uczestnik zatwierdzi plan.

Kilka zgłoszeń naraz wykonujemy workflow `run-tasks`: każde zgłoszenie na własnej gałęzi i w osobnym worktree, aż do opisu PR. Zanim przygotujesz plan, przeczytaj `.agents/skills/run-tasks/SKILL.md` i postępuj według niego. Pliki ról `implementer.md` i `tester.md` leżą w tym samym katalogu.
