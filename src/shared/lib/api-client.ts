import type { z } from 'zod'

import { env } from '@/shared/config/env'

/**
 * The ONE HTTP client. Features never call fetch() directly — they call
 * `apiClient.get(path, schema)` from their own api/ folder.
 *
 * - Auth: the session lives in an httpOnly cookie, so `credentials: 'include'`
 *   is all we need; no tokens are kept in JS-readable storage.
 * - Errors: every failure becomes an ApiError with a single, predictable shape.
 * - Validation: responses are parsed with a Zod schema at the boundary.
 */

export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly details: unknown

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }

  get isUnauthorized(): boolean {
    return this.status === 401
  }

  /** 4xx errors are the caller's fault; retrying them will not help. */
  get isClientError(): boolean {
    return this.status >= 400 && this.status < 500
  }
}

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

interface RequestOptions {
  body?: unknown
  query?: Record<string, string | number | boolean | undefined>
  signal?: AbortSignal
  timeoutMs?: number
}

const DEFAULT_TIMEOUT_MS = 15_000

function buildUrl(path: string, query?: RequestOptions['query']): string {
  // Resolve against the page origin so a relative base like "/api" works everywhere.
  const url = new URL(
    `${env.apiUrl}${path.startsWith('/') ? path : `/${path}`}`,
    window.location.origin,
  )
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined) url.searchParams.set(key, String(value))
  }
  return url.toString()
}

async function toApiError(response: Response): Promise<ApiError> {
  let payload: { code?: string; message?: string; details?: unknown } = {}
  try {
    payload = (await response.json()) as typeof payload
  } catch {
    // Body was not JSON — fall back to the status text.
  }
  return new ApiError(
    response.status,
    payload.code ?? `HTTP_${response.status}`,
    payload.message ?? (response.statusText || 'Request failed'),
    payload.details,
  )
}

async function request<TSchema extends z.ZodType>(
  method: Method,
  path: string,
  schema: TSchema,
  options: RequestOptions = {},
): Promise<z.infer<TSchema>> {
  const { body, query, signal, timeoutMs = DEFAULT_TIMEOUT_MS } = options
  const timeoutSignal = AbortSignal.timeout(timeoutMs)
  const combinedSignal = signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal

  let response: Response
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        ...(body !== undefined && { 'Content-Type': 'application/json' }),
        'X-Request-Id': crypto.randomUUID(),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: combinedSignal,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'TimeoutError') {
      throw new ApiError(0, 'TIMEOUT', 'The server took too long to respond.')
    }
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    throw new ApiError(0, 'NETWORK_ERROR', 'Could not reach the server. Check your connection.')
  }

  if (!response.ok) throw await toApiError(response)

  const data: unknown = response.status === 204 ? null : await response.json()
  const result = schema.safeParse(data)
  if (!result.success) {
    throw new ApiError(
      response.status,
      'INVALID_RESPONSE',
      `Unexpected response shape from ${method} ${path}`,
      result.error.issues,
    )
  }
  return result.data
}

export const apiClient = {
  get: <S extends z.ZodType>(path: string, schema: S, options?: Omit<RequestOptions, 'body'>) =>
    request('GET', path, schema, options),
  post: <S extends z.ZodType>(path: string, schema: S, options?: RequestOptions) =>
    request('POST', path, schema, options),
  put: <S extends z.ZodType>(path: string, schema: S, options?: RequestOptions) =>
    request('PUT', path, schema, options),
  patch: <S extends z.ZodType>(path: string, schema: S, options?: RequestOptions) =>
    request('PATCH', path, schema, options),
  delete: <S extends z.ZodType>(path: string, schema: S, options?: RequestOptions) =>
    request('DELETE', path, schema, options),
}
