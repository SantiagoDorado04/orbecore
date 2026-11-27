import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // [[POR CONFIRMAR: dominio propio definitivo en TODO.md; temporalmente orvatia.github.io]]
  site: 'https://orvatia.github.io',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'viewport',
  },
  integrations: [
    sitemap({
      filter: (url) => !url.includes('/gracias/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
