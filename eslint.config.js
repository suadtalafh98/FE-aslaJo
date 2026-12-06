import js from '@eslint/js'
import boundaries from 'eslint-plugin-boundaries'
import betterTailwind from 'eslint-plugin-better-tailwindcss'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import { fileURLToPath } from 'node:url'
import tseslint from 'typescript-eslint'

/**
 * Architecture layers. Imports may only point the way the arrows go:
 *
 *   app → pages → features → shared-ui / shared
 *
 * - A feature is used by others ONLY through its index.ts (its public API).
 * - The design system is used ONLY through src/shared/ui/index.ts.
 * - shared never imports features, pages or app.
 */
const ELEMENTS = [
  { type: 'app', pattern: 'src/app' },
  { type: 'pages', pattern: 'src/pages' },
  { type: 'feature', pattern: 'src/features/*', capture: ['name'] },
  { type: 'shared-ui', pattern: 'src/shared/ui' },
  { type: 'shared', pattern: 'src/shared/*' },
  { type: 'styles', pattern: 'src/styles' },
  { type: 'test', pattern: 'src/test' },
]

const featurePublicApi = { element: { type: 'feature', fileInternalPath: 'index.ts' } }
const designSystemPublicApi = { element: { type: 'shared-ui', fileInternalPath: 'index.ts' } }
const sharedLayer = [{ element: { type: 'shared' } }, designSystemPublicApi]

export default defineConfig([
  globalIgnores(['dist', 'storybook-static', 'playwright-report', 'test-results', 'public']),

  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      // Components must not fetch directly — go through a feature's api/ + shared/lib/api-client.
      'no-restricted-globals': [
        'error',
        {
          name: 'fetch',
          message: 'Use apiClient from @/shared/lib/api-client inside a feature api/ folder.',
        },
      ],
    },
  },

  // ── Module boundaries ────────────────────────────────────────────────────
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries },
    settings: {
      'import/resolver': { [fileURLToPath(new URL('./eslint-resolver.cjs', import.meta.url))]: {} },
      'boundaries/elements': ELEMENTS,
      'boundaries/files': [{ pattern: '**/*.{test,stories}.{ts,tsx}', category: 'test' }],
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          message:
            '{{ from.type }} must not import {{ to.type }}/{{ to.internalPath }}. Go through the public index.ts or move the code down a layer.',
          policies: [
            // Anything may import files inside its own element.
            { allow: { dependency: { relationship: { to: 'internal' } } } },
            {
              from: { element: { type: 'app' } },
              allow: {
                to: [
                  { element: { type: ['pages', 'styles', 'test'] } },
                  featurePublicApi,
                  ...sharedLayer,
                ],
              },
            },
            {
              from: { element: { type: 'pages' } },
              allow: { to: [featurePublicApi, ...sharedLayer] },
            },
            {
              from: { element: { type: 'feature' } },
              allow: { to: [featurePublicApi, ...sharedLayer] },
            },
            {
              from: { element: { type: ['shared', 'shared-ui'] } },
              allow: { to: sharedLayer },
            },
            // Test helpers may wire up anything.
            { from: { element: { type: 'test' } }, allow: { to: { element: { type: '*' } } } },
            // Tests and stories may use the test helpers.
            {
              from: { file: { categories: 'test' } },
              allow: { to: { element: { type: 'test' } } },
            },
          ],
        },
      ],
    },
  },

  // ── Tailwind: catch unknown classes (anything not in our tokens) and conflicts ──
  {
    files: ['src/**/*.tsx'],
    plugins: { 'better-tailwindcss': betterTailwind },
    settings: {
      'better-tailwindcss': {
        entryPoint: 'src/styles/globals.css',
        callees: ['cn', 'cva'],
      },
    },
    rules: {
      'better-tailwindcss/no-unknown-classes': ['error', { ignore: ['^group$', '^peer$'] }],
      'better-tailwindcss/no-conflicting-classes': 'error',
      'better-tailwindcss/no-duplicate-classes': 'error',
      'better-tailwindcss/no-deprecated-classes': 'error',
    },
  },

  // The API client is the one place allowed to call fetch.
  {
    files: ['src/shared/lib/api-client.ts'],
    rules: { 'no-restricted-globals': 'off' },
  },

  // Tests, stories and config files.
  {
    files: ['**/*.{test,stories}.{ts,tsx}', 'src/test/**', 'e2e/**', '.storybook/**'],
    rules: { 'react-refresh/only-export-components': 'off' },
  },
  {
    files: ['*.config.{js,ts}', 'e2e/**', '.storybook/**'],
    languageOptions: { globals: globals.node },
  },
])
