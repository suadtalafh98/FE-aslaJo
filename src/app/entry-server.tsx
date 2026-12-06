/**
 * Build-time renderer (SSG). `scripts/prerender.mjs` calls `render(url)` for every page in
 * every locale and writes the HTML into dist/, so crawlers, social previews and users on
 * slow devices get real content and correct <head> tags before any JavaScript runs.
 * Never shipped to the browser.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'

import { createHeadCollector, HeadCollectorProvider, headToHtml } from '@/shared/seo'

import { Providers } from './providers'
import { prerenderPaths, routes } from './routes'

export { prerenderPaths }
export { locales, localizePath } from '@/shared/i18n'

export interface RenderResult {
  html: string
  head: string
  lang: string
  dir: 'rtl' | 'ltr'
  status: number
}

export async function render(url: string): Promise<RenderResult> {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(new URL(url, 'http://localhost')))
  if (context instanceof Response) {
    throw new Error(`Unexpected redirect while prerendering ${url}`)
  }

  const router = createStaticRouter(handler.dataRoutes, context)
  const collector = createHeadCollector()

  const html = renderToString(
    <StrictMode>
      <HeadCollectorProvider collector={collector}>
        <Providers>
          {/* hydrate={false}: no inline hydration <script>, so the CSP can forbid inline scripts. */}
          <StaticRouterProvider router={router} context={context} hydrate={false} />
        </Providers>
      </HeadCollectorProvider>
    </StrictMode>,
  )

  if (!collector.head) throw new Error(`Page ${url} did not call usePageMeta()`)

  return {
    html,
    head: headToHtml(collector.head),
    lang: collector.head.lang,
    dir: collector.head.dir,
    status: context.statusCode,
  }
}
