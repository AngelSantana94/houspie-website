import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Dominio final: se usa para canonical y hreflang.
  site: 'https://houspie.be',
  vite: { plugins: [tailwindcss()] },
});
