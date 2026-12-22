# Houspie — landing page (v3)

Astro + Tailwind CSS + DaisyUI + TypeScript. Idioma principal: neerlandés (nl).

## Arrancar (Node 22.23.4 o superior)
    npm install
    npm run dev      # abre http://localhost:4321
    npm run build    # type check + versión final en dist/

## Dónde se edita cada cosa
- Textos: `src/i18n/nl.json` (principal), `en.json` y `es.json`
- Precios: `src/data/pricing.ts` (se actualiza toda la web)
- Calendario de ejemplo (datos ficticios): `src/data/demo.ts`
- Colores: `src/styles/global.css`
- Logo y favicon: `public/brand/` (original en `design/`)
- Secciones: `src/components/`

## Añadir un idioma (p. ej. francés)
1. Copiar `src/i18n/nl.json` a `src/i18n/fr.json` y traducir.
2. Añadir `fr` en `src/i18n/config.ts` (locales y localeMeta) y en `src/i18n/index.ts`.
La URL sale sola (`/fr/`) y el selector lo muestra. Quitar un idioma: lo contrario.

## Pendiente antes de publicar
- Precios de Verhuur (1.850 € + 65 €/mes) y Webshop: provisionales.
- Páginas legales (privacidad, cookies, condiciones): en el pie salen como "binnenkort". Cuando existan, poner su ruta en `legal` de `src/components/Footer.astro`.
- Datos de empresa en el pie (nombre legal, nº de empresa, contacto).
- Permiso de los clientes para mostrar Tu Guía en Brujas y TourManager en "Werk".
- `site` en `astro.config.mjs` asume https://houspie.be (canonical y hreflang).
- Conectar el formulario de contacto (ahora es solo demo).
- Calendario y móvil son ejemplos visuales con datos ficticios, no una conexión real.
