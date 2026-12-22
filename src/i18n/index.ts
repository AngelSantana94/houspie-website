import nl from './nl.json';
import en from './en.json';
import es from './es.json';
import { defaultLocale, type Locale } from './config';

const dictionaries: Record<Locale, unknown> = { nl, en, es };

function lookup(dict: unknown, key: string): unknown {
  return key.split('.').reduce<unknown>((node, part) => (node as Record<string, unknown> | undefined)?.[part], dict);
}

export function useTranslations(locale: Locale) {
  const get = <T = string>(key: string): T => {
    const value = lookup(dictionaries[locale], key) ?? lookup(dictionaries[defaultLocale], key);
    if (value === undefined) throw new Error(`Falta la traducción: ${key}`);
    return value as T;
  };
  const t = (key: string, vars: Record<string, string | number> = {}): string =>
    Object.entries(vars).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, String(value)), get<string>(key));
  return { t, get };
}
