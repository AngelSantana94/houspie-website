import type { Locale } from '../i18n/config';
import type { LegalDoc } from './legal-types';
import { privacy } from './privacy';
import { cookies } from './cookies';
import { termsEs } from './terms.es';
import { termsEn } from './terms.en';
import { termsNl } from './terms.nl';

export type LegalKind = 'privacy' | 'cookies' | 'terms';

export const legalDocs: Record<LegalKind, Record<Locale, LegalDoc>> = {
  privacy,
  cookies,
  terms: { es: termsEs, en: termsEn, nl: termsNl },
};
