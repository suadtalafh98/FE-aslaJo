import type { ReactNode } from 'react'

import { cn } from '@/shared/lib/cn'
import { useCountUp } from '@/shared/lib/use-count-up'

interface StatProps {
  value: number
  label: ReactNode
  /** Start delay in ms, to stagger a row of figures. */
  delay?: number
  className?: string
}

/**
 * A key figure for a <dl>: the number counts up when it comes into view while the track
 * above it fills in step, led by a small dot. The track follows the reading direction.
 *
 * React renders the final state (full track, real number); useCountUp animates the DOM
 * directly. Digits are tabular and the figure sits in a fixed grid cell, so counting never
 * shifts the layout.
 */
export function Stat({ value, label, delay = 0, className }: StatProps) {
  const { rootRef, numberRef } = useCountUp<HTMLDivElement, HTMLSpanElement>(value, { delay })

  return (
    <div ref={rootRef} className={cn('group grid content-start gap-3 [--progress:1]', className)}>
      <dt className="order-2 text-caption text-muted-foreground">{label}</dt>
      {/* A <dl> group may only hold dt/dd, so the decorative track lives inside the dd. */}
      <dd className="order-1 grid gap-6">
        <span aria-hidden className="relative block h-0.5 bg-border">
          <span className="absolute inset-0 scale-x-(--progress) bg-primary ltr:origin-left rtl:origin-right" />
          <span
            className={cn(
              'absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_0_4px] shadow-primary/20',
              'start-[calc(var(--progress)*100%)] ltr:-translate-x-1/2 rtl:translate-x-1/2',
              'opacity-0 transition-opacity duration-(--duration-slow) group-data-counting:opacity-100',
            )}
          />
        </span>
        <span
          ref={numberRef}
          className="text-display leading-none font-bold text-emphasis tabular-nums"
        >
          {value}
        </span>
      </dd>
    </div>
  )
}
