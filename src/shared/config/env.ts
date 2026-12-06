/**
 * Client environment. Values are validated at BUILD time in vite.config.ts (a bad value
 * fails `npm run dev` / `npm run build` immediately), so the browser bundle needs no
 * validation library here — this file runs on every page load and must stay tiny.
 *
 * Everything in import.meta.env that starts with VITE_ is shipped to the browser —
 * it is public configuration, never a secret.
 */
const trimSlash = (value: string) => value.replace(/\/$/, '')

export const env = {
  apiUrl: trimSlash(import.meta.env.VITE_API_URL ?? '/api'),
  enableMocks: import.meta.env.VITE_ENABLE_MOCKS === 'true',
  siteUrl: trimSlash(import.meta.env.VITE_SITE_URL ?? 'http://localhost:5173'),
  mode: import.meta.env.MODE,
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
} as const
