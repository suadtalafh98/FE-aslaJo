import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * tailwind-merge must know our custom type scale (styles/tokens/typography.css).
 * Otherwise it treats `text-heading` as a text COLOUR and silently drops it when
 * combined with `text-foreground`. Keep this list in sync with the tokens.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'display',
            'heading',
            'subheading',
            'title',
            'lead',
            'body',
            'label',
            'caption',
            'eyebrow',
          ],
        },
      ],
    },
  },
})

/**
 * Merge class names, letting later Tailwind classes win over earlier conflicting ones.
 * `cn('px-2 text-body', isActive && 'bg-primary', className)`
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
