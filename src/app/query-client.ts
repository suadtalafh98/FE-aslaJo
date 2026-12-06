import { QueryClient } from '@tanstack/react-query'

import { ApiError } from '@/shared/lib/api-client'

/** One place for server-state defaults. Also used by tests (src/test/utils.tsx). */
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        // Retrying a 4xx (bad input, unauthorised, not found) never helps.
        retry: (failureCount, error) =>
          !(error instanceof ApiError && error.isClientError) && failureCount < 2,
        refetchOnWindowFocus: true,
      },
      mutations: {
        retry: false,
      },
    },
  })
}
