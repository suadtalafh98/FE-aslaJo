import type { StorybookConfig } from '@storybook/react-vite'

/** Storybook reuses vite.config.ts (Tailwind plugin, "@" alias) automatically. */
const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
}

export default config
