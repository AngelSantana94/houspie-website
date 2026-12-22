// Datos del negocio para SEO local (JSON-LD). Se cambian aquí y se actualiza toda la web.
import { contact } from './contact';

export const site = 'https://houspie.be';

export const business = {
  name: 'Houspie',
  // Debe coincidir con lo que se ve en el footer.
  street: 'Oostlaan',
  postalCode: '8850',
  city: 'Ardooie',
  region: 'West-Vlaanderen',
  country: 'BE',
  // Poblaciones donde quieres aparecer. Edita libremente.
  areas: ['Ardooie', 'Tielt', 'Pittem', 'Ruiselede', 'Wingene', 'Roeselare', 'Izegem', 'Kortrijk', 'Brugge'],
};

const og = (l: string) => ({ nl: 'nl_BE', en: 'en_GB', es: 'es_ES' } as Record<string, string>)[l];
export const ogLocale = og;

export function businessJsonLd(description: string, inLanguage: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${site}/#business`,
    name: business.name,
    url: `${site}/`,
    description,
    image: `${site}/og-image.png`,
    logo: `${site}/brand/logo-full.webp`,
    telephone: `+${contact.whatsappNumber}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.street,
      postalCode: business.postalCode,
      addressLocality: business.city,
      addressRegion: business.region,
      addressCountry: business.country,
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: business.region },
      ...business.areas.map((name) => ({ '@type': 'City', name })),
    ],
    knowsAbout: ['Webdesign', 'Webshops', 'Boekingssystemen', 'SEO'],
    availableLanguage: ['nl', 'en', 'es'],
    inLanguage,
  };
}
