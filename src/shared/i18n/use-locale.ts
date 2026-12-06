import { useLocation } from 'react-router'

import { getLocaleFromPath, localeMeta, localizePath, type Locale, type Localized } from './locale'

/** Current locale (from the URL) plus helpers bound to it. */
export function useLocale() {
  const { pathname } = useLocation()
  const locale = getLocaleFromPath(pathname)
  return {
    locale,
    dir: localeMeta[locale].dir,
    /** Locale-aware path for links: `to('/about')` → `/en/about` on English pages. */
    to: (path: string) => localizePath(path, locale),
  }
}

/**
 * Picks the current locale's copy from a colocated content object.
 *
 *   const content = { ar: { title: 'من نحن' }, en: { title: 'About' } } satisfies Localized<…>
 *   const t = useCopy(content)  // → { title: 'About' } on /en/…
 */
export function useCopy<T>(content: Localized<T>): T {
  const { locale } = useLocale()
  return content[locale]
}

export type { Locale }
