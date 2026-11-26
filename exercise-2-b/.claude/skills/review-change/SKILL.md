---
name: review-change
description: Użyj, gdy ktoś prosi o sprawdzenie, odbiór albo przyjęcie zmiany oddanej przez programistę (np. opisanej w CHANGE.md) względem zadania z katalogu tasks. Porównuje każde kryterium akceptacji z kodem i testami i kończy się decyzją przyjąć albo odesłać do poprawy.
---

# Odbiór zmiany

## Kroki

1. Przeczytaj zadanie z katalogu `tasks/` i opis zmiany. Wypisz kryteria akceptacji. Deklaracja programisty, że coś zrobił albo że testy przechodzą, nie jest dowodem.
2. Przy każdym kryterium wskaż fragment kodu, który je realizuje, i test, który je sprawdza. Przy teście napisz, na jakich danych działa i co dokładnie sprawdza jego asercja.
3. Przy każdym kryterium zapytaj: który test przestałby przechodzić, gdyby to kryterium było zepsute? Jeśli żaden, kryterium jest niesprawdzone, nawet gdy test o pasującej nazwie jest zielony.
4. Sprawdź przypadki graniczne z kryteriów: dokładne progi, więcej niż jedną sztukę, wartości skrajne. Dla co najmniej jednego zakupu policz należność ręcznie z zadania i porównaj z wynikiem kodu. Możesz uruchamiać testy i przykład, ale niczego nie edytuj.
5. Oddaj odpowiedź dokładnie w formacie poniżej. Nie dodawaj innych sekcji ani wstępu.

## Format odpowiedzi

Zastąp nawiasy kwadratowe treścią. Kwoty pisz w złotych, z przecinkiem (np. 359,98 zł).

```markdown
## [❌ ODSYŁAM DO POPRAWY albo ✅ PRZYJMUJĘ] · [numer zadania]

> [Jedno zdanie: najważniejszy powód decyzji.]

### Zakup, który to rozstrzyga

[Opis koszyka i klienta w jednej linijce.]

|               | Według zadania | Według kodu |
|---------------|---------------:|------------:|
| Suma          |                |             |
| Rabat         |                |             |
| Do zapłaty    |                |             |

### Kryteria akceptacji

| Kryterium | Kod | Test i co naprawdę sprawdza | Stan |
|-----------|-----|-----------------------------|------|
| AC1 …     | `plik:linia` | nazwa testu: dane → asercja | ✅ / ⚠️ / ❌ |

✅ działa i jest sprawdzone · ⚠️ działa, ale żaden test by nie padł, gdyby się zepsuło · ❌ nie działa

### Do poprawy

1. [Konkretna poprawka dla programisty: plik, co zmienić, jaki test dopisać.]

### Co uruchomiłem

- `node --test`: [X z Y testów zielonych]
- [inne polecenia i ich wynik]
```
