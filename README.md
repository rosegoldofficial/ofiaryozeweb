# ofiaryoze.pl – makieta strony

1. Rozpakuj katalog i otwórz go w Claude Code.
2. Wklej pierwszą wiadomość z `PIERWSZY-PROMPT.md`.
3. Gdy makieta się podoba, wklej drugą wiadomość. Publikuje stronę na GitHub Pages.

Podgląd na komputerze: `python3 -m http.server 8000 -d site`

Strona na GitHub Pages jest publiczna. Pages z prywatnego repozytorium wymaga płatnego planu GitHuba. W publicznym repozytorium każdy przeczyta też `docs/` i `CLAUDE.md`.

| Katalog | Zawartość |
|---|---|
| `site/` | to, co trafia do internetu: strona, style, kroje, logo |
| `docs/` | brief, zasady marki, komponenty, wzory grafik |
| `CLAUDE.md` | zasady, które Claude Code czyta sam |

Kroje Schibsted Grotesk i Atkinson Hyperlegible Next są na licencji SIL OFL. Ikony: Lucide, licencja ISC.
