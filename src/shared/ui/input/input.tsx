import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/cn'

import { fieldVariants, type FieldVariant } from './field-variants'

export interface InputProps extends ComponentProps<'input'> {
  variant?: FieldVariant
}

/** Text input. Pair it with FormField for a label, hint and error message. */
export function Input({ className, type = 'text', variant, ...props }: InputProps) {
  return (
    <input type={type} className={cn(fieldVariants({ variant }), 'h-11', className)} {...props} />
  )
}
