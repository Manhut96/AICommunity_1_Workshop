# AI Tech Session #1: ćwiczenia z agentem AI

Ćwiczenia ze szkolenia „Praca z agentami AI”. Wszystkie dotyczą tego samego fikcyjnego sklepu z butami, który działa w terminalu. Wątek dnia to rabat lojalnościowy.

## Informacje ogólne

### Czego potrzebujesz

- Node.js 24 lub 26,
- Git,
- agenta, który czyta pliki i uruchamia polecenia na Twoim komputerze, np. GitHub Copilot w VS Code (tryb agenta), Claude Code albo Codex. Zwykły czat w przeglądarce nie wystarczy.

Sklep nie ma żadnych zależności, więc niczego nie instalujesz przez `npm install`.

### Jak pobrać ćwiczenia

Sklonuj repozytorium do folderu poza swoimi projektami:

```text
git clone https://github.com/Manhut96/AICommunity_1_Workshop.git
```

Użyj `git clone`, a nie „Download ZIP”. Ćwiczenie 3B tworzy gałęzie, więc potrzebuje repozytorium gita.

### Jak uruchomić ćwiczenie

1. Otwórz w agencie jeden folder ćwiczenia, np. `exercise-1-a`. Nie otwieraj całego repozytorium.
2. Zacznij nową rozmowę.
3. Wklej cały tekst z `PROMPT.md` z tego folderu.

Każdy wariant (A, B, C) to osobny folder i osobna rozmowa. Warianty jednego ćwiczenia rób na tym samym modelu i tym samym ustawieniu effort, bo inaczej nie porównasz wyników. Jeśli agent prosi o dostęp do innego folderu, odmów i sprawdź, który masz otwarty.

### Przydatne polecenia

Uruchamiasz je w folderze ćwiczenia albo prosisz o to agenta:

```text
node demo.js        # paragon klienta po trzech wcześniejszych zamówieniach
node demo.js 2      # ten sam zakup po dwóch zamówieniach
node --test         # testy
```

Codex na Windowsie uruchamia polecenia w swoim sandboksie i czasem pisze, że nie ma `node`, choć go masz. Poproś wtedy, żeby uruchomił polecenie poza sandboksem, albo wpisz je sam w terminalu.

### Na szkoleniu

Pytania zgłaszasz na czacie przez ❓. Gdy skończysz ćwiczenie, daj ✅.

Gdy utkniesz, zajrzyj do wskazówek na końcu tego dokumentu. Najpierw spróbuj sam.

## Ćwiczenie 1: poznaj nieznane repo

Jesteś analitykiem. Biznes chce sam zmieniać próg i stawkę rabatu lojalnościowego, bez programisty. Sprawdzasz, jak sklep liczy rabat dziś i które pliki trzeba zmienić.

| Folder | Wariant |
|---|---|
| `exercise-1-a` | Projekt bez `AGENTS.md`. |
| `exercise-1-b` | Ten sam projekt z `AGENTS.md`, w którym zespół opisał architekturę i swoje zasady. |

Zrób 1A, zachowaj odpowiedź i zanotuj, ile trwała. Potem otwórz 1B w nowej rozmowie, powtórz i porównaj obie odpowiedzi.

## Ćwiczenie 2: odbierz zmianę w rabatach

Jesteś testerem. Programista opisał swoją zmianę w `CHANGE.md`, a zadanie leży w `tasks/LOYALTY-TIERS.md`. Decydujesz, czy ją przyjąć.

| Folder | Wariant |
|---|---|
| `exercise-2-a` | Długi prompt, który mówi, co sprawdzić i jak oddać wynik. |
| `exercise-2-b` | Krótki prompt i skill `review-change` z krokami odbioru i formatem odpowiedzi. |
| `exercise-2-c` | Dla chętnych: agent przeprowadza z Tobą wywiad i zapisuje Twój własny skill. |

Zrób 2A i 2B w osobnych rozmowach i porównaj odpowiedzi. W 2C, gdy skill będzie zapisany, otwórz ten folder w nowej rozmowie i napisz: „Programista oddał zmianę opisaną w CHANGE.md. Sprawdź, czy mogę ją przyjąć.” Sprawdź, czy Twój skill uruchomił się sam.

## Ćwiczenie 3: cztery zgłoszenia, jeden agent czy workflow

Jesteś programistą. W `tasks/` leżą cztery niezależne zgłoszenia: SHOE-301, STOCK-118, PRICE-240 i RET-208. Sekcja „Pliki” w każdym zgłoszeniu mówi, co wolno zmienić. Oba foldery mają te same zgłoszenia i ten sam prompt.

| Folder | Wariant |
|---|---|
| `exercise-3-a` | Jeden agent robi zgłoszenia po kolei w jednym folderze. |
| `exercise-3-b` | Workflow `run-tasks`: każde zgłoszenie dostaje własną gałąź i worktree, implementatorzy i testerzy pracują równolegle, a na końcu są gałęzie gotowe do PR. |

Otwórz oba foldery w dwóch oknach agenta i w obu wklej prompt. Agent najpierw pokazuje plan i czeka. Gdy plan Ci pasuje, napisz „Zgoda, wykonaj ten plan.” i zanotuj godzinę.

Wynik obejrzysz w terminalu:

```text
git status                                            # w exercise-3-a
git log --oneline --graph --branches="task/*" -n 20   # w exercise-3-b
```

Sprzątanie po 3B, w folderze `exercise-3-b`, dla każdego zgłoszenia:

```text
git worktree remove .worktrees/<ID>
git branch -D task/<ID>
```

Pobrałeś ZIP zamiast `git clone`? Przed 3B uruchom raz w folderze `exercise-3-b`: `git init`, `git add .` i `git commit -m start`.

## Wskazówki

<details>
<summary>Ćwiczenie 1</summary>

- Jeśli narzędzie pokazuje diagram Mermaid jako tekst, czytaj nazwy połączone strzałkami.
- Porównaj listy plików do zmiany z 1A i 1B. Co stałoby się ze stawką rabatu, gdyby programista wykonał każdą z propozycji?
- Masz chwilę? Przewidź, ile zapłaci klient po dwóch zamówieniach, i sprawdź to przez `node demo.js 2`.

</details>

<details>
<summary>Ćwiczenie 2</summary>

- Prompt w 2B nie wspomina o skillu. Agent ma sam rozpoznać po jego opisie, że pasuje do prośby. Jeśli tego nie zrobi, napisz: „Użyj skilla review-change”.
- Porównując 2A i 2B, sprawdź, czy decyzja jest ta sama i która odpowiedź ma czytelniejszy układ.
- Szablon odpowiedzi ze skilla znajdziesz w `exercise-2-b/.agents/skills/review-change/SKILL.md`, w sekcji „Format odpowiedzi”. Claude Code czyta jego kopię z `.claude/skills/`.
- Jeśli utkniesz, uruchom `node demo.js` i porównaj rabat z paragonem z ćwiczenia 1.
- Jeśli Twój skill z 2C nie uruchomił się sam, popraw jego pole `description`, a resztę zostaw.

</details>

<details>
<summary>Ćwiczenie 3</summary>

- W planie 3B sprawdź, ilu subagentów i jakie gałęzie zapowiada orkiestrator.
- Jeśli w 3B orkiestrator robi wszystko sam, napisz: „Uruchom subagentów zgodnie z `.agents/skills/run-tasks/SKILL.md`”.
- Porównaj w obu wariantach czas pracy, liczbę gałęzi gotowych do PR i liczbę testów.

</details>
