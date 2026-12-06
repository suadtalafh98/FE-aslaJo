/// <reference types="vite/client" />

/** Public build-time configuration (validated in vite.config.ts). */
interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_ENABLE_MOCKS?: 'true' | 'false'
  readonly VITE_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
