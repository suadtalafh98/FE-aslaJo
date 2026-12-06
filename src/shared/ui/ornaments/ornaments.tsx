import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/cn'

/**
 * Brand line-art, drawn in currentColor so it follows the text colour token.
 * All are decorative (aria-hidden); never use them to carry meaning.
 */

type SvgProps = Omit<ComponentProps<'svg'>, 'children'>

/** The Sindyan oak mark: a sapling inside a circle. */
export function BrandMark({ className, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
      className={cn('size-10', className)}
      {...props}
    >
      <circle cx="24" cy="24" r="22" strokeWidth="1" />
      <path d="M24 40V22M24 30c-6-2-10-6-11-12M24 26c6-2 10-6 11-12" />
      <path d="M24 22c-5-2-7-8 0-14 7 6 5 12 0 14Z" />
    </svg>
  )
}

/** Concentric growth rings, as in a cut oak trunk. */
export function TreeRings({ className, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      stroke="currentColor"
      aria-hidden
      className={cn('pointer-events-none', className)}
      {...props}
    >
      {[24, 52, 82, 110, 136, 160, 182, 198].map((r) => (
        <circle key={r} cx="200" cy="200" r={r} strokeWidth="1.25" />
      ))}
    </svg>
  )
}

/** A single oak leaf outline. */
export function LeafOutline({ className, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 48 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden
      className={cn('pointer-events-none', className)}
      {...props}
    >
      <path d="M24 78V8" />
      <path d="M24 6c10 6 14 14 10 20 6 4 8 12 2 18 4 6 2 14-6 18-2 4-4 6-6 8-2-2-4-4-6-8-8-4-10-12-6-18-6-6-4-14 2-18-4-6 0-14 10-20Z" />
      <path d="M24 22l-8-6M24 22l8-6M24 38l-10-6M24 38l10-6M24 54l-8-5M24 54l8-5" />
    </svg>
  )
}

/** A hand-drawn branch rule used under large section titles. */
export function BranchLine({ className, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 900 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      preserveAspectRatio="none"
      aria-hidden
      className={cn('pointer-events-none h-10 w-full', className)}
      {...props}
    >
      <path d="M0 40C200 28 420 22 860 34" />
      <path d="M220 34c30 6 50 10 60 12M440 22c20-10 40-14 60-16M720 30c20 6 40 12 60 14" />
    </svg>
  )
}

/**
 * A large decorative index numeral ("01", "02"…). The number is drawn by CSS (::before content),
 * not as text: it repeats the list order, so it is purely ornamental and is neither read aloud
 * nor counted by contrast checks — which is why it may be as faint as the design wants.
 */
export function OrnamentalNumber({
  value,
  className,
  ...props
}: Omit<ComponentProps<'span'>, 'children'> & { value: number }) {
  return (
    <span
      aria-hidden
      data-number={String(value).padStart(2, '0')}
      className={cn('before:content-[attr(data-number)]', className)}
      {...props}
    />
  )
}
