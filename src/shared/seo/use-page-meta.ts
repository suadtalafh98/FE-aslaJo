import { use, useEffect } from 'react'

import { useLocale } from '@/shared/i18n'

import { applyHead, buildHead, type HeadData, type PageMeta } from './head'
import { HeadCollectorContext } from './head-collector'

/**
 * Declares a page's title, description and URL. Call once per page.
 * - During prerender, the head is captured and written into the static HTML.
 * - In the browser, it updates <title>, <html lang/dir>, meta and hreflang tags on navigation.
 */
export function usePageMeta(meta: PageMeta): void {
  const { locale } = useLocale()
  const head = buildHead(meta, locale)
  use(HeadCollectorContext)?.collect(head)

  const key = JSON.stringify(head)
  useEffect(() => {
    applyHead(JSON.parse(key) as HeadData)
  }, [key])
}
