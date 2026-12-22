---
name: zespol-strony
description: Zwołuje zespół agentów w różnych rolach (art director, architekt frontendu, redaktor, klient, tester, SEO, marketing, prawnik-kontroler, sceptyk i inne), którzy niezależnie oceniają stronę www, landing page, makietę, tekst lub grafikę, a potem łączy ich wnioski w jeden plan i wdraża zmiany. Używaj, gdy ktoś pisze „sprawdź jako zespół”, „oceń z różnych ról”, „niech agenci to ocenią”, „co byś poprawił na stronie”, „rozbuduj stronę”, „zrób, żeby to wyglądało dobrze”, „wygląda jak szablon”, „w czym zbudować stronę, np. Astro”, albo prosi o audyt, drugą opinię lub przegląd przed publikacją, także bez słowa „zespół”.
---

# Zespół strony

Kilka ról patrzy na tę samą stronę osobno, bo każda widzi inny problem. Wartość powstaje na końcu: jedna decyzja zamiast pięciu list życzeń.

## 1. Ustal cel i granice

Przeczytaj, co jest: `CLAUDE.md`, `README`, brief, zasady marki, kod strony. Zapisz sobie:

- **Cel strony** i jedna rzecz, którą ma zrobić odwiedzający.
- **Prośbę właściciela dosłownie.** Własne streszczenie gubi ton, np. „ma być ładnie, ale nie korporacyjnie”.
- **Granice:** kolory, język, zakazane obietnice, czego nie wolno pokazać lub opublikować.
- **Tryb:** sama ocena czy ocena z wdrożeniem. „Sprawdź” i „oceń” to ocena. „Rozbuduj”, „popraw”, „zrób” to także wdrożenie.

Pytaj tylko o to, czego nie da się wyczytać, a co zmieni wynik.

Gdy właściciel wskaże inną stronę lub rozmowę jako wzór, weź z niej metody i układ. Marki, logotypów, liczb i opinii klientów nie przenoś, jeśli wyraźnie o to nie prosi.

## 2. Zrób zrzuty przed oceną

Zrób zrzuty całej strony na telefonie (ok. 390 px) i komputerze (1280 px), a przy formularzu także stan z błędem. Obejrzyj je. Ocena wyglądu z samego kodu przeoczy to, co widać od razu. Jeśli sekcje pojawiają się przy przewijaniu, przewiń stronę przed zrzutem i sprawdź, czy nie wyszły puste.

## 3. Dobierz 3–5 ról

Opisy i gotowe zadania są w `references/role.md`. Przeczytaj ten plik przed wysłaniem zadań.

| Prośba | Role |
|---|---|
| Ma wyglądać lepiej | art director, redaktor, klient |
| Rozbudowa strony | art director, architekt, redaktor, klient, tester |
| W czym to zbudować | architekt, sceptyk |
| Przed publikacją | tester, SEO, prawnik-kontroler, bezpieczeństwo |
| Mało zgłoszeń | klient, marketing, redaktor |
| Grafiki i posty | art director, strażnik marki, redaktor |

Więcej ról zwykle powtarza te same uwagi i kosztuje. Dodaj kolejną tylko wtedy, gdy ma własne pytanie, na które nikt inny nie odpowie.

## 4. Wyślij zadania

Zapisz wspólną odprawę w jednym pliku w katalogu tymczasowym, żeby każda rola startowała z tych samych faktów:

```markdown
# Odprawa
Prośba właściciela (dosłownie): …
Cel strony: …
Pliki do przeczytania: …
Zrzuty: …
Granice: …
Tylko czytaj. Nie zmieniaj plików projektu, nie commituj, nie publikuj, nie uruchamiaj kolejnych agentów.
Pliki tymczasowe: tylko <katalog tymczasowy>/<rola>/.
Odpowiedź do 500 słów:
1. Ocena 1–10 i jedno zdanie dlaczego.
2. Do 6 zmian od najważniejszej: miejsce, co dokładnie zrobić, nakład S/M/L.
3. Czego nie robić.
4. Werdykt w swojej dziedzinie.
Oddziel to, co sprawdzone, od opinii.
```

Uruchom role równolegle, w jednym kroku. Daj każdej własny katalog, a przy lokalnym serwerze własny port, żeby sobie nie przeszkadzały. Role nie dostają opinii pozostałych, bo wtedy zaczynają się zgadzać.

Gdy nie ma narzędzia do agentów, przejdź role po kolei samodzielnie. Zapisz wnioski jednej, zanim zaczniesz następną, i powiedz, że to jedna osoba w kilku rolach.

## 5. Połącz wnioski

Zaczekaj na wszystkie role. Nie zgaduj, co powie ta, która jeszcze pracuje.

1. Połącz powtórzenia. Uwaga od dwóch ról niezależnie zwykle jest ważniejsza.
2. Sprawdź samodzielnie każdy błąd, który ma trafić do planu. Role też się mylą.
3. Rozstrzygnij spory w tej kolejności: prawo i bezpieczeństwo, dostępność, polecenie właściciela, cel strony, zasady marki, gust. Jeśli polecenie właściciela zderza się z dwoma pierwszymi, powiedz mu o tym zamiast po cichu wybierać.
4. Podziel resztę: **robimy teraz**, **później**, **nie robimy** (z powodem).
5. Osobno wypisz decyzje właściciela: złamanie zasady marki, koszty, dane firmy, publikacja, teksty dla prawnika.

Pokaż wynik krótko:

```markdown
**Werdykt:** jedno zdanie.
| Rola | Ocena | Najważniejszy wniosek |
**Robimy teraz:** …
**Nie robimy:** … bo …
**Twoja decyzja:** …
```

## 6. Wdróż i sprawdź

W trybie z wdrożeniem buduj od razu po podsumowaniu. Zatrzymaj się tylko przy decyzjach właściciela, resztę rób dalej.

- Najpierw rzeczy zepsute, potem treść, potem wygląd, na końcu ozdoby.
- Jedna osoba zmienia pliki. Kilka agentów w tych samych plikach nadpisuje sobie pracę.
- Przed poprawkami wyglądu przeczytaj `references/szablon.md`: po czym widać stronę z szablonu i co zrobić zamiast tego.
- Zrób zrzuty po zmianach w tych samych szerokościach i porównaj z poprzednimi.
- Sprawdź: poziome przewijanie, klawiaturę, formularz pusty, błędny i poprawny, konsolę, linki.
- Powiedz wprost, czego nie udało się sprawdzić.

Ocena nie jest zgodą na publikację. Zanim cokolwiek wypchniesz, sprawdź, czy repozytorium jest publiczne i czy nie trafią tam notatki, brief albo dane klientów.

## Uczciwość

- „Klient” to symulacja, nie badanie. Nie pisz „użytkownicy uważają”.
- „Prawnik” wskazuje miejsca do sprawdzenia. Nie wydaje opinii prawnej.
- Nikt nie wymyśla opinii, liczb, klientów, nagród ani podstaw prawnych. Brak danych zostaje w nawiasie, np. `[telefon]`.
- Oceny 1–10 porządkują rozmowę, nie są pomiarem.
