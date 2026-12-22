import { localeMeta, type Locale } from '../i18n/config';

// Se cambian aquí y se actualiza toda la web.
export const prices = {
  website: 995,
  shop: 1195,
  extraPage: 45,
  extraLanguage: 150,
  care: 29,
  rentalSetup: 1850,     // tarjeta "Web + base de datos + sistema de reservas"
  rentalMonthly: 65,
} as const;

export function money(locale: Locale, amount: number): string {
  return new Intl.NumberFormat(localeMeta[locale].intl, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(amount);
}