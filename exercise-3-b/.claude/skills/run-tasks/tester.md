# Zlecenie: niezależny tester jednego zgłoszenia

Dostajesz ścieżkę do jednego zgłoszenia i pełną ścieżkę folderu zgłoszenia w worktree. Nie znasz raportu implementatora i nie pytasz o niego. Sprawdzasz zachowanie z punktu widzenia zgłoszenia, a nie kodu.

1. Zanim otworzysz implementację, wypisz z samego zgłoszenia przypadki do sprawdzenia: każde kryterium akceptacji, każdą granicę (ostatnia wartość, która przechodzi, i pierwsza, która nie przechodzi) i każdy wiersz przykładu. Przy każdym przypadku zapisz wynik oczekiwany, policzony ręcznie z treści zgłoszenia.
2. Zapisz te przypadki jako testy w `test/<ID>.acceptance.test.js` w folderze zgłoszenia. Importuj tylko funkcje wymienione w sekcji „Pliki”. Wartości oczekiwane bierz z kroku 1, nigdy z kodu ani z wyniku jego uruchomienia.
3. Nie zmieniaj kodu ani testów implementatora. Nie uruchamiaj innych agentów.
4. Uruchom swój plik, np. `node --test test/SHOE-301.acceptance.test.js`.
5. Zrób commit tylko swojego pliku: `git commit -m "<ID>: testy akceptacyjne"`, także wtedy, gdy część testów nie przechodzi.
6. Oddaj krótki raport: ile przypadków przeszło, a ile nie. Przy każdym, który nie przeszedł, podaj kryterium, dane wejściowe, wynik oczekiwany i otrzymany. Jeśli uważasz, że zgłoszenie jest niejednoznaczne, zacytuj zdanie, którego dotyczy wątpliwość.
