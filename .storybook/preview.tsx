import '../src/styles/fonts'
import '../src/styles/globals.css'

import type { Preview } from '@storybook/react-vite'

/**
 * Same tokens and fonts as the site. The toolbar switches language AND direction,
 * so every component is reviewed in Arabic (RTL) and English (LTR).
 */
const preview: Preview = {
  globalTypes: {
    locale: {
      description: 'Language and text direction',
      toolbar: {
        title: 'Locale',
        icon: 'globe',
        items: [
          { value: 'ar', title: 'العربية (RTL)' },
          { value: 'en', title: 'English (LTR)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { locale: 'ar' },
  decorators: [
    (Story, context) => {
      const root = document.documentElement
      const locale = context.globals.locale === 'en' ? 'en' : 'ar'
      root.lang = locale
      root.dir = locale === 'ar' ? 'rtl' : 'ltr'
      return (
        <div className="bg-background p-6 text-foreground">
          <Story />
        </div>
      )
    },
  ],
  parameters: {
    layout: 'fullscreen',
    controls: { matchers: { color: /(background|color)$/i } },
    // Fail the a11y panel on violations instead of only listing them.
    a11y: { test: 'error' },
  },
}

export default preview
