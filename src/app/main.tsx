import '@/styles/fonts'
import '@/styles/globals.css'

import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter, matchRoutes } from 'react-router'
import { RouterProvider } from 'react-router/dom'

import { env } from '@/shared/config/env'

import { Providers } from './providers'
import { routes } from './routes'

/**
 * In development without a backend, serve the API from MSW (see src/test/mocks).
 * The raw import.meta.env check is replaced at build time, so in a production build
 * with mocks off the whole MSW chunk is removed as dead code.
 */
async function enableMocking() {
  if (import.meta.env.VITE_ENABLE_MOCKS !== 'true' || !env.enableMocks) return
  const { worker } = await import('@/test/mocks/browser')
  await worker.start({ onUnhandledFrame: 'bypass', quiet: env.isProd })
}

/**
 * Lazy routes must be loaded BEFORE hydrating, otherwise the first client render would
 * show nothing where the prerendered page is, and React would throw away the HTML.
 */
async function loadLazyRouteModules() {
  const matches = matchRoutes(routes, window.location) ?? []
  await Promise.all(
    matches.map(async ({ route }) => {
      if (typeof route.lazy !== 'function') return
      const routeModule = await route.lazy()
      Object.assign(route, { ...routeModule, lazy: undefined })
    }),
  )
}

/**
 * Hydrate only when the static HTML was rendered for exactly this URL. A query string
 * (e.g. ?category=art) or a host's fallback page means the markup won't match, so we
 * render from scratch instead of producing hydration errors.
 */
function canHydrate(root: HTMLElement): boolean {
  const normalise = (path: string) => path.replace(/\/+$/, '') || '/'
  const rendered = root.dataset.prerenderedPath
  return (
    root.hasChildNodes() &&
    rendered !== undefined &&
    normalise(rendered) === normalise(window.location.pathname) &&
    window.location.search === ''
  )
}

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Missing #root element in index.html')

await enableMocking()
await loadLazyRouteModules()

const router = createBrowserRouter(routes)
const app = (
  <StrictMode>
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  </StrictMode>
)

if (canHydrate(rootElement)) {
  hydrateRoot(rootElement, app)
} else {
  rootElement.replaceChildren()
  createRoot(rootElement).render(app)
}
