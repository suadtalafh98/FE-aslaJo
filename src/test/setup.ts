import '@testing-library/jest-dom/vitest'

import { cleanup } from '@testing-library/react'

import { resetMockState } from './mocks/handlers'
import { server } from './mocks/server'

// jsdom has no matchMedia; useMediaQuery needs it.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }),
})

// Any request without a handler is a bug in the test — fail loudly.
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterEach(() => {
  cleanup()
  server.resetHandlers()
  resetMockState()
})
afterAll(() => server.close())
