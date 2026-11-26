# Zlecenie: implementator jednego zgłoszenia

Dostajesz ścieżkę do jednego zgłoszenia i pełną ścieżkę swojego folderu zgłoszenia, czyli folderu ćwiczenia w osobnym worktree na gałęzi `task/<ID>`. Inni implementatorzy pracują w tym samym czasie w swoich worktree.

1. Pracuj wyłącznie w swoim folderze zgłoszenia. Przeczytaj tam `AGENTS.md`, zgłoszenie i kod, którego ono dotyczy.
2. Zmieniaj wyłącznie pliki z sekcji „Pliki” swojego zgłoszenia. Nie twórz plików `test/*.acceptance.test.js`; należą do testera. Nie uruchamiaj innych agentów i nie instaluj zależności.
3. Zaimplementuj zgłoszenie i napisz własne testy w pliku testów ze zgłoszenia.
4. Uruchom w swoim folderze zgłoszenia `node --test` i popraw błędy.
5. Zrób commit tylko swoich plików: `git add <pliki>` i `git commit -m "<ID>: <tytuł zgłoszenia>"`.
6. Oddaj krótki raport, najwyżej 10 linijek: zmienione pliki, hash commita, wynik testów, wątpliwości co do zgłoszenia.
