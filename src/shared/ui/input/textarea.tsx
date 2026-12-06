import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/cn'

import { fieldVariants, type FieldVariant } from './field-variants'

export interface TextareaProps extends ComponentProps<'textarea'> {
  variant?: FieldVariant
}

/** Multi-line text input that grows with its content (where supported). */
export function Textarea({ className, variant, rows = 5, ...props }: TextareaProps) {
  return (
    <textarea
      rows={rows}
      className={cn(
        fieldVariants({ variant }),
        '[field-sizing:content] min-h-32 resize-y py-2',
        className,
      )}
      {...props}
    />
  )
}
