import { defineConfig } from 'astro/config';

// Na GitHub Pages adres i ścieżkę podaje workflow. Przy własnej domenie ścieżka jest pusta.
export default defineConfig({
  site: process.env.SITE_URL || 'https://rosegoldofficial.github.io',
  base: process.env.BASE_PATH ?? '/ofiaryozeweb',
  trailingSlash: 'always',
  // Wartość domyślna usuwa odstępy między elementami w osobnych wierszach.
  compressHTML: true,
});
