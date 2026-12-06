import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigation } from 'react-router'

import { useCopy } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { startScrollReveal } from '@/shared/lib/scroll-reveal'

import { layoutContent } from './content'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

/**
 * After a client-side navigation: scroll to the top (or to #hash) and move focus to <main>,
 * so screen-reader and keyboard users start at the new page — as with a full page load.
 * Search-param changes (activity filters) are not page changes and keep scroll and focus.
 */
function useRouteChangeFocus() {
  const { pathname, hash } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) {
      target.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname, hash])

  return mainRef
}

/** Site chrome shared by every page. */
export function RootLayout() {
  const t = useCopy(layoutContent)
  const navigation = useNavigation()
  const mainRef = useRouteChangeFocus()

  // Marks the page as interactive (hydrated). Used by E2E tests and available to CSS.
  useEffect(() => {
    document.documentElement.dataset.hydrated = ''
  }, [])

  // Every section's content fades and rises into view as it scrolls in (all pages).
  useEffect(() => startScrollReveal(), [])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-3 focus:shadow-md"
      >
        {t.skipToContent}
      </a>

      <SiteHeader />

      <main
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className={cn(
          'flex-1 transition-opacity duration-(--duration-normal) outline-none',
          navigation.state === 'loading' && 'opacity-70',
        )}
      >
        <Outlet />
      </main>

      <SiteFooter />
    </div>
  )
}
