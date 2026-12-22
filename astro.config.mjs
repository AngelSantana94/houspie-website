import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Dominio final: se usa para canonical, hreflang y sitemap.
  site: 'https://houspie.be',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'nl', locales: { nl: 'nl-BE', en: 'en', es: 'es' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
