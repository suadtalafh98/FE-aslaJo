/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import { imagetools } from 'vite-imagetools'
import { z } from 'zod'

/** Candidate widths for responsive images; never larger than the source file. */
const RESPONSIVE_WIDTHS = [480, 800, 1200, 1600, 1920]

/**
 * Public env vars (VITE_*) are validated here, at build time: a typo fails the build
 * instead of shipping a broken site, and the browser bundle needs no validator.
 */
const envSchema = z.object({
  VITE_API_URL: z.string().min(1).optional(),
  VITE_ENABLE_MOCKS: z.enum(['true', 'false']).optional(),
  VITE_SITE_URL: z.url().optional(),
})

function validateEnv(mode: string) {
  const result = envSchema.safeParse(loadEnv(mode, process.cwd(), 'VITE_'))
  if (!result.success) {
    throw new Error(`Invalid environment variables:\n${z.prettifyError(result.error)}`)
  }
  if (mode === 'production' && !result.data.VITE_SITE_URL) {
    throw new Error('VITE_SITE_URL is required for production builds (canonical URLs, sitemap).')
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  validateEnv(mode)
  return {
    plugins: [
      react(),
      tailwindcss(),
      /**
       * `import photo from './photo.jpg?responsive'` → a Picture object with AVIF, WebP and
       * JPEG srcsets plus intrinsic width/height (no layout shift). Generated at build time.
       * `?og` produces a single 1200px JPEG for social previews.
       */
      imagetools({
        defaultDirectives: async (url, metadata) => {
          if (url.searchParams.has('responsive')) {
            const { width = RESPONSIVE_WIDTHS[0] } = await metadata()
            const widths = [...RESPONSIVE_WIDTHS.filter((w) => w < width), width]
            return new URLSearchParams({
              w: widths.join(';'),
              format: 'avif;webp;jpg',
              quality: '72',
              as: 'picture',
            })
          }
          if (url.searchParams.has('og')) {
            return new URLSearchParams({ w: '1200', format: 'jpg', quality: '80' })
          }
          return new URLSearchParams()
        },
      }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      // Keep fonts and images as files so the CSP needs no `data:` sources.
      assetsInlineLimit: 0,
      // dist/.vite/manifest.json: lets the prerenderer preload each page's own chunks.
      // Read and then deleted by scripts/prerender.mjs; never deployed.
      manifest: true,
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      include: ['src/**/*.test.{ts,tsx}'],
      css: false,
    },
  }
})
