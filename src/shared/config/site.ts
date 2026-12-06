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
    facebook: 'https://www.facebook.com/sindyan.association/',
    instagram: 'https://www.instagram.com/sindyan.association/',
  },
} as const
