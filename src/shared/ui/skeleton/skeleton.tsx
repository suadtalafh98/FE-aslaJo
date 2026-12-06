import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/cn'

/**
 * Placeholder shape while content loads. Size it with className (h-12, w-1/2…).
 * It is decorative: put aria-busy and an accessible label on the region that is loading.
 * The pulse stops for users who prefer reduced motion.
 */
export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      aria-hidden
      className={cn('rounded-md bg-muted motion-safe:animate-pulse', className)}
      {...props}
    />
  )
}

interface SkeletonListProps {
  /** How many placeholder rows to show. */
  count: number
  /** Classes for each row, e.g. "h-12" or "h-24 rounded-lg". */
  itemClassName?: string
  className?: string
  /** Announced to screen readers, e.g. "Loading orders". */
  label: string
}

/** A loading region of repeated skeleton rows, already marked busy and labelled. */
export function SkeletonList({ count, itemClassName, className, label }: SkeletonListProps) {
  return (
    <div role="status" aria-busy="true" aria-label={label} className={cn('grid gap-2', className)}>
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} className={itemClassName} />
      ))}
    </div>
  )
}
