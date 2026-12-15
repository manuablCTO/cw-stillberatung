// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// TODO: echte Domain eintragen, sobald sie feststeht (wichtig für Sitemap, Canonical & OG-Bilder)
export default defineConfig({
  site: 'https://www.cw-stillberatung.de',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
