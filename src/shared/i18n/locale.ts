/**
 * Locales live in the URL: Arabic (the default) at `/…`, English at `/en/…`.
 * The URL is the single source of truth, so every page is shareable, crawlable
 * and prerendered per language, with no flash of the wrong language.
 */

export const locales = ['ar', 'en'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'ar'

export const localeMeta = {
  ar: { dir: 'rtl', htmlLang: 'ar', ogLocale: 'ar_JO', label: 'العربية' },
  en: { dir: 'ltr', htmlLang: 'en', ogLocale: 'en_US', label: 'English' },
} as const satisfies Record<
  Locale,
  { dir: 'rtl' | 'ltr'; htmlLang: string; ogLocale: string; label: string }
>

/** Copy for one piece of UI, in every locale. A missing translation is a type error. */
export type Localized<T> = Record<Locale, T>

const EN_PREFIX = '/en'

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`) ? 'en' : 'ar'
}

/** Removes the locale prefix: `/en/about` → `/about`, `/en` → `/`. */
export function stripLocale(pathname: string): string {
  if (getLocaleFromPath(pathname) === 'ar') return pathname || '/'
  return pathname.slice(EN_PREFIX.length) || '/'
}

/** Builds a locale-specific path from a locale-neutral one: (`/about`, `en`) → `/en/about`. */
export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  if (locale === defaultLocale) return clean
  return clean === '/' ? EN_PREFIX : `${EN_PREFIX}${clean}`
}

/** The same page in another language: (`/en/about`, `ar`) → `/about`. */
export function switchLocalePath(pathname: string, target: Locale): string {
  return localizePath(stripLocale(pathname), target)
}
