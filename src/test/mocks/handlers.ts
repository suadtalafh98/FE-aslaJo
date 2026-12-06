import { delay, http, HttpResponse } from 'msw'

import { contactSchema } from '@/features/contact'

/**
 * Fake API used by tests (Node) and by `npm run dev` (browser, VITE_ENABLE_MOCKS=true).
 * It behaves like the real backend should: validate again on the server, rate-limit,
 * and answer with the same error shape the api-client expects ({ code, message }).
 */

const RATE_LIMIT = { max: 3, windowMs: 60_000 }
let recentSubmissions: number[] = []

/** Called between tests so state never leaks from one test to the next. */
export function resetMockState() {
  recentSubmissions = []
}

export const handlers = [
  http.post('*/api/contact', async ({ request }) => {
    await delay(400)

    const now = Date.now()
    recentSubmissions = recentSubmissions.filter((t) => now - t < RATE_LIMIT.windowMs)
    if (recentSubmissions.length >= RATE_LIMIT.max) {
      return HttpResponse.json(
        { code: 'RATE_LIMITED', message: 'Too many messages. Try again later.' },
        { status: 429, headers: { 'Retry-After': '60' } },
      )
    }

    const parsed = contactSchema.safeParse(await request.json().catch(() => null))
    if (!parsed.success) {
      return HttpResponse.json(
        { code: 'VALIDATION_ERROR', message: 'Invalid message.', details: parsed.error.issues },
        { status: 422 },
      )
    }

    recentSubmissions.push(now)
    return HttpResponse.json({ id: crypto.randomUUID() }, { status: 201 })
  }),
]
