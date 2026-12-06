import { QueryClientProvider } from '@tanstack/react-query'
import { render, type RenderOptions } from '@testing-library/react'
import type { ReactElement } from 'react'
import { createMemoryRouter, RouterProvider, type RouteObject } from 'react-router'

import { createQueryClient } from '@/app/query-client'

interface Options extends Omit<RenderOptions, 'wrapper'> {
  /** Initial URL, e.g. '/en/activities?category=art'. The path decides the locale. */
  route?: string
  /** Extra routes, e.g. to assert navigation. */
  routes?: RouteObject[]
}

/**
 * Renders UI with the same providers as the app (fresh QueryClient per test,
 * no retries) inside an in-memory router.
 */
export function renderWithProviders(
  ui: ReactElement,
  { route = '/', routes = [], ...options }: Options = {},
) {
  const queryClient = createQueryClient()
  queryClient.setDefaultOptions({ queries: { retry: false, staleTime: Infinity } })

  const router = createMemoryRouter([{ path: '*', element: ui }, ...routes], {
    initialEntries: [route],
  })

  return {
    queryClient,
    router,
    ...render(
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>,
      options,
    ),
  }
}
