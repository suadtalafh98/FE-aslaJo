import type { RouteObject } from 'react-router'

// Only the slugs are used here; tree-shaking keeps the article data in the lazy news chunks.
import { newsSlugs } from '@/features/news'
import { ErrorPage } from '@/pages/error-page'

import { RootLayout } from './layout/root-layout'

/**
 * Every page is lazy-loaded, so each route ships as its own chunk.
 * The same route tree is used by the browser router and by the prerenderer
 * (src/app/entry-server.tsx), so both always render identical markup.
 */
const pages: RouteObject[] = [
  {
    index: true,
    lazy: () => import('@/pages/home-page').then((m) => ({ Component: m.HomePage })),
  },
  {
    path: 'about',
    lazy: () => import('@/pages/about-page').then((m) => ({ Component: m.AboutPage })),
  },
  {
    path: 'activities',
    lazy: () => import('@/pages/activities-page').then((m) => ({ Component: m.ActivitiesPage })),
  },
  {
    path: 'activities/policy-brief',
    lazy: () => import('@/pages/policy-brief-page').then((m) => ({ Component: m.PolicyBriefPage })),
  },
  {
    path: 'activities/adaptlab-youth',
    lazy: () =>
      import('@/pages/adaptlab-youth-page').then((m) => ({ Component: m.AdaptLabYouthPage })),
  },
  {
    path: 'news',
    lazy: () => import('@/pages/news-page').then((m) => ({ Component: m.NewsPage })),
  },
  {
    path: 'news/:slug',
    lazy: () => import('@/pages/news-article-page').then((m) => ({ Component: m.NewsArticlePage })),
  },
  {
    path: 'contact',
    lazy: () => import('@/pages/contact-page').then((m) => ({ Component: m.ContactPage })),
  },
  {
    path: '*',
    lazy: () => import('@/pages/not-found-page').then((m) => ({ Component: m.NotFoundPage })),
  },
]

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    children: [
      {
        // Page-level boundary: the header and footer stay usable if a page crashes.
        ErrorBoundary: ErrorPage,
        children: [...pages, { path: 'en', children: pages }],
      },
    ],
  },
]

/** Locale-neutral paths that are prerendered to static HTML (each in every locale). */
export const prerenderPaths = [
  '/',
  '/about',
  '/activities',
  '/activities/policy-brief',
  '/activities/adaptlab-youth',
  '/news',
  ...newsSlugs.map((slug) => `/news/${slug}` as const),
  '/contact',
] as const
