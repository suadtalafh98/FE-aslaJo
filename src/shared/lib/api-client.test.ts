import { http, HttpResponse } from 'msw'
import { z } from 'zod'

import { server } from '@/test/mocks/server'

import { apiClient, ApiError } from './api-client'

const pingSchema = z.object({ ok: z.boolean() })

describe('apiClient', () => {
  it('returns parsed data on success and sends query params', async () => {
    let receivedUrl = ''
    server.use(
      http.get('*/api/ping', ({ request }) => {
        receivedUrl = request.url
        return HttpResponse.json({ ok: true })
      }),
    )

    await expect(
      apiClient.get('/ping', pingSchema, { query: { a: 1, b: undefined } }),
    ).resolves.toEqual({
      ok: true,
    })
    expect(new URL(receivedUrl).search).toBe('?a=1')
  })

  it('normalises error responses into ApiError', async () => {
    server.use(
      http.get('*/api/ping', () =>
        HttpResponse.json({ code: 'FORBIDDEN', message: 'Nope' }, { status: 403 }),
      ),
    )

    const error = await apiClient.get('/ping', pingSchema).catch((e: unknown) => e)

    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({
      status: 403,
      code: 'FORBIDDEN',
      message: 'Nope',
      isClientError: true,
    })
  })

  it('rejects responses that do not match the schema', async () => {
    server.use(http.get('*/api/ping', () => HttpResponse.json({ ok: 'yes' })))

    await expect(apiClient.get('/ping', pingSchema)).rejects.toMatchObject({
      code: 'INVALID_RESPONSE',
    })
  })
})
