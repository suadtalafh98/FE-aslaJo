import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/cn'

const eyebrowVariants = cva('flex items-center gap-3 text-eyebrow uppercase', {
  variants: {
    tone: {
      default: 'text-muted-foreground',
      inverse: 'text-inverse-muted-foreground',
      accent: 'text-deep-accent',
      spark: 'text-spark',
      highlight: 'text-highlight',
    },
  },
  defaultVariants: { tone: 'default' },
})

export interface EyebrowProps extends ComponentProps<'p'>, VariantProps<typeof eyebrowVariants> {}

/**
 * Small label above a section heading (“الجذور”, “ROOTS”), led by a short rule.
 * It is a paragraph, not a heading, so the document outline stays clean.
 */
export function Eyebrow({ tone, className, children, ...props }: EyebrowProps) {
  return (
    <p className={cn(eyebrowVariants({ tone }), className)} {...props}>
      <span aria-hidden className="h-px w-8 bg-current opacity-60" />
      {children}
    </p>
  )
}
