# ofiaryoze.pl – makieta strony

Statyczna strona zbudowana w [Astro](https://astro.build). Wymaga Node.js 22.23.4 lub nowszego.

```bash
npm install
```

```bash
npm run dev
```

Podgląd: http://localhost:4321/ofiaryozeweb/. Gotową stronę buduje `npm run build` do katalogu `dist/`.

| Katalog | Zawartość |
|---|---|
| `src/tresci/` | teksty: problemy, kroki, pytania, wzór wiadomości |
| `src/pages/` | podstrony |
| `src/components/` | nagłówek, stopka, rysunki, ikony |
| `src/styles/` | kolory i kroje (`tokens.css`), komponenty, układ strony |
| `src/skrypty/` | formularz, kopiowanie i drukowanie |
| `public/` | logo i ikony |

- Linki wewnętrzne przechodzą przez `adres()` z `src/adres.ts`, bo strona działa w podkatalogu.
- Jednoliterowe słowa na końcu wiersza poprawia automatycznie `src/middleware.ts`.
- Makieta ma `noindex`, a formularz niczego nie wysyła ani nie zapisuje.
- Każdy push na `main` publikuje stronę na GitHub Pages.

Kroje Schibsted Grotesk i Atkinson Hyperlegible Next są na licencji SIL OFL. Ikony: Lucide, licencja ISC.
