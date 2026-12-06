import { ChevronDown } from 'lucide-react'
import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/cn'

import { fieldVariants, type FieldVariant } from '../input'

export interface SelectProps extends ComponentProps<'select'> {
  variant?: FieldVariant
}

/**
 * Styled native <select>. Native keeps keyboard, screen-reader and mobile pickers
 * working for free; reach for a Radix Select only when options need rich content.
 * Pair it with FormField for a label, or give it an aria-label.
 */
export function Select({ className, variant, children, ...props }: SelectProps) {
  return (
    <div className={cn('relative', className)}>
      <select
        className={cn(fieldVariants({ variant }), 'h-11 cursor-pointer appearance-none pe-9')}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  )
}
