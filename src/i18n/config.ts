// Para añadir un idioma: 1) crear src/i18n/<codigo>.json, 2) añadirlo aquí y en src/i18n/index.ts.
export const locales = ['nl', 'en', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'nl';

export const localeMeta: Record<Locale, { label: string; name: string; lang: string; intl: string }> = {
  nl: { label: 'NL', name: 'Nederlands', lang: 'nl-BE', intl: 'nl-BE' },
  en: { label: 'EN', name: 'English', lang: 'en', intl: 'en-GB' },
  es: { label: 'ES', name: 'Español', lang: 'es', intl: 'es-ES' },
};

export function localePath(locale: Locale, hash = ''): string {
  return (locale === defaultLocale ? '/' : `/${locale}/`) + hash;
}
