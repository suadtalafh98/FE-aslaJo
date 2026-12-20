import type { Localized } from '@/shared/i18n'

/** Organisation details used by the header, footer, SEO tags and structured data. */
export const site = {
  name: {
    ar: 'أرض السنديان',
    en: 'Ard Al-Sindyan',
  } satisfies Localized<string>,
  legalName: {
    ar: 'أرض السنديان للتنمية البيئية',
    en: 'Ard Al-Sindyan for Environmental Development',
  } satisfies Localized<string>,
  shortName: { ar: 'أرض السنديان', en: 'Ard Al-Sindyan' } satisfies Localized<string>,
  tagline: 'ASLA · SINDYAN',
  social: {
    instagram: 'https://www.instagram.com/alsendyanlandassociationasla/',
    facebook: 'https://www.facebook.com/p/Al-Sendyan-Land-Association-ASLA-100087742665263/',
  },
  email: 'info@asla-jo.org',
  phone: { display: '+962 7 8111 9345', href: 'tel:+962781119345' },
  address: {
    street: {
      ar: 'شارع الملك عبدالله الثاني، إربد',
      en: 'King Abdullah II Street, Irbid',
    } satisfies Localized<string>,
    locality: { ar: 'إربد', en: 'Irbid' } satisfies Localized<string>,
    /** Google plus code: precise even where street numbers are not used. */
    plusCode: 'GVQ6+MG3',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=GVQ6%2BMG3%20Irbid%2C%20Jordan',
  },
} as const
