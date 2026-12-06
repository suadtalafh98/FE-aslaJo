import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps, ElementType } from 'react'

import { cn } from '@/shared/lib/cn'

const textVariants = cva('', {
  variants: {
    variant: {
      display: 'text-display',
      heading: 'text-heading',
      subheading: 'text-subheading',
      title: 'text-title',
      lead: 'text-lead',
      body: 'text-body',
      label: 'text-label',
      caption: 'text-caption',
    },
    tone: {
      default: 'text-foreground',
      /** Brand green for headlines on light backgrounds. */
      emphasis: 'text-emphasis',
      muted: 'text-muted-foreground',
      primary: 'text-primary',
      inverse: 'text-inverse-foreground',
      'inverse-muted': 'text-inverse-muted-foreground',
      danger: 'text-danger',
      success: 'text-success',
    },
  },
  defaultVariants: { variant: 'body', tone: 'default' },
})

type TextVariant = NonNullable<VariantProps<typeof textVariants>['variant']>

/** Sensible semantic element per variant; override with `as` when the outline needs it. */
const defaultElement: Record<TextVariant, ElementType> = {
  display: 'h1',
  heading: 'h2',
  subheading: 'h2',
  title: 'h3',
  lead: 'p',
  body: 'p',
  label: 'span',
  caption: 'span',
}

type TextElement = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div' | 'label' | 'strong'

export interface TextProps extends ComponentProps<'p'>, VariantProps<typeof textVariants> {
  /** Choose the HTML element separately from the visual style (heading levels!). */
  as?: TextElement
}

/**
 * Typography from the design tokens.
 * <Text variant="heading" tone="emphasis" as="h1">من نحن</Text>
 * <Text variant="lead" tone="muted">…</Text>
 */
export function Text({ as, variant, tone, className, ...props }: TextProps) {
  const Component = as ?? defaultElement[variant ?? 'body']
  return <Component className={cn(textVariants({ variant, tone }), className)} {...props} />
}
