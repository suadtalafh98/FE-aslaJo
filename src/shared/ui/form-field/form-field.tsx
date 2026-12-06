import { useId, type ReactNode } from 'react'

import { cn } from '@/shared/lib/cn'

/** Props FormField hands to its control so label, hint and error are announced correctly. */
export interface FieldControlProps {
  id: string
  'aria-invalid': boolean
  'aria-describedby': string | undefined
}

export interface FormFieldProps {
  label: ReactNode
  /** Helper text shown under the control. */
  hint?: ReactNode
  /** Validation message. When present the control is marked aria-invalid. */
  error?: string
  /** Visually marks the field as required (still set `required` on the control). */
  required?: boolean
  className?: string
  children: (control: FieldControlProps) => ReactNode
}

/**
 * Label + control + hint + error, with ids wired up for screen readers.
 *
 * <FormField label="Email" error={errors.email?.message}>
 *   {(control) => <Input type="email" {...control} {...register('email')} />}
 * </FormField>
 */
export function FormField({ label, hint, error, required, className, children }: FormFieldProps) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className={cn('grid gap-1.5', className)}>
      <label htmlFor={id} className="text-label text-foreground">
        {label}
        {required && (
          <span className="ms-0.5 text-danger" aria-hidden>
            *
          </span>
        )}
      </label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy })}
      {hint && (
        <p id={hintId} className="text-caption text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-caption text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
