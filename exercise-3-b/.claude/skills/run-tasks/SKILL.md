---
name: run-tasks
description: Użyj, gdy trzeba wykonać kilka zgłoszeń z katalogu tasks w jednej sesji. Każde zgłoszenie dostaje własną gałąź i worktree, implementują je subagenci pracujący równolegle, każde sprawdza niezależny tester, a na końcu powstają gałęzie gotowe do PR.
---

# Od zgłoszeń do PR

Jesteś orkiestratorem. Rozdzielasz pracę, pilnujesz bramek i zbierasz wyniki. Sam nie piszesz kodu ani testów.

Każdą implementację i każde sprawdzenie wykonuje osobny subagent. Używasz narzędzia do subagentów, które ma Twoje środowisko (np. Agent lub Task w Claude Code, subagenci w Codex, `runSubagent` w GitHub Copilot). Zgoda uczestnika na plan z kroku 2 jest jego prośbą o uruchomienie tych subagentów i o utworzenie gałęzi.

Każde zgłoszenie ma własną gałąź `task/<ID>` (np. `task/SHOE-301`) i własny worktree w `.worktrees/<ID>`, czyli osobną kopię roboczą repozytorium. Dzięki temu subagenci pracują jednocześnie i nie przeszkadzają sobie, a każda gałąź to osobny PR.

## Kroki

1. Przeczytaj `AGENTS.md` i wszystkie zgłoszenia z `tasks/`. Z sekcji „Pliki” każdego zgłoszenia wypisz pliki, które wolno zmienić. Sprawdź `git status`: jeśli folder ćwiczenia ma niezatwierdzone zmiany, napisz o tym uczestnikowi, bo nie trafią do gałęzi.
2. Pokaż plan w tabeli: zgłoszenie, gałąź, pliki implementatora, plik testera (`test/<ID>.acceptance.test.js`). Pliki testerów dodaje ten workflow, więc nie łamią sekcji „Pliki” zgłoszeń. Pod tabelą napisz wprost, ilu subagentów uruchomisz i ilu z nich będzie pracować jednocześnie. Poczekaj na zgodę uczestnika.
3. Po zgodzie utwórz worktree dla każdego zgłoszenia, w folderze ćwiczenia: `git worktree add .worktrees/<ID> -b task/<ID>`. Jeśli gałąź już istnieje, dodaj na końcu nazwy `-2`. Worktree zawiera całe repozytorium, więc folder ćwiczenia jest w nim pod tą samą ścieżką względną co w głównej kopii (sprawdzisz ją przez `git rev-parse --show-prefix`). Folder zgłoszenia to `.worktrees/<ID>/<ta ścieżka>`, a nie sam korzeń worktree. Subagentom podajesz jego pełną ścieżkę.
4. Uruchom implementatorów **jednocześnie**, po jednym na zgłoszenie, w jednym kroku, a nie jednego po drugim. Każdy dostaje treść pliku `implementer.md` z tego katalogu, ścieżkę zgłoszenia i pełną ścieżkę swojego folderu zgłoszenia.
5. Gdy implementatorzy skończą, uruchom **jednocześnie** testerów, po jednym na zgłoszenie. Każdy dostaje treść pliku `tester.md`, ścieżkę zgłoszenia i ten sam folder zgłoszenia. Testerowi nie przekazujesz raportu implementatora ani swoich uwag o kodzie.
6. Jeśli tester zgłosi przypadek, który nie przechodzi, przekaż implementatorowi tego zgłoszenia nazwę testu oraz wartość oczekiwaną i otrzymaną. Implementator poprawia kod, a nie test testera, i robi osobny commit. Najwyżej dwie rundy poprawek na zgłoszenie. Jeśli po nich test nadal nie przechodzi albo implementator uważa, że tester źle odczytał zgłoszenie, zatrzymaj się i pokaż oba stanowiska uczestnikowi.
7. Na koniec w każdym folderze zgłoszenia sam uruchom `node --test`. Pokaż historię gałęzi poleceniem `git log --oneline --graph --branches="task/*" -n 20`. Oddaj odpowiedź w formacie poniżej.

## Format odpowiedzi

```markdown
## Wynik: [X z Y gałęzi gotowych do PR]

| Gałąź | Commity | Testy testera | Co złapał tester | Poprawki | `node --test` | Stan |
|-------|---------|---------------|------------------|----------|---------------|------|
| task/SHOE-301 | 2 | 9/9 ✅ | [np. 47 odrzucane jako spoza zakresu] albo „nic” | [liczba rund] | 21/21 ✅ | ✅ / ❌ |

[wynik `git log --oneline --graph` z kroku 7]

### Opisy PR

**task/SHOE-301: [tytuł zgłoszenia]**
[2–3 zdania: co zmienia, jak sprawdzone, co poza zakresem.]

(tak samo dla każdej gałęzi)

**Subagenci:** [ilu implementatorów i testerów, ilu pracowało jednocześnie]
**Do decyzji uczestnika:** [sporne punkty albo „brak”]
**Sprzątanie po review:** `git worktree remove .worktrees/<ID>` dla każdej gałęzi.
```
