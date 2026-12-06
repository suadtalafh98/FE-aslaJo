import { cva, type VariantProps } from 'class-variance-authority'

/**
 * One look for every text-like control (Input, Textarea, Select), so forms stay consistent.
 * Error styling is driven by `aria-invalid`, which FormField sets for you.
 */
export const fieldVariants = cva(
  [
    'w-full min-w-0 text-body text-surface-foreground placeholder:text-muted-foreground',
    'transition-colors duration-(--duration-fast)',
    'focus-visible:outline-none',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'aria-invalid:border-danger',
  ],
  {
    variants: {
      variant: {
        /** Boxed field — dense UIs. */
        outline: [
          'rounded-md border border-input bg-surface px-3 shadow-sm',
          'focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40',
          'aria-invalid:focus-visible:ring-danger/40',
        ],
        /** Editorial field: a single baseline, as in the brand's contact form. */
        underline: [
          'border-0 border-b border-input bg-transparent px-0.5',
          'focus-visible:border-b-2 focus-visible:border-primary',
        ],
      },
    },
    defaultVariants: { variant: 'outline' },
  },
)

export type FieldVariant = NonNullable<VariantProps<typeof fieldVariants>['variant']>
