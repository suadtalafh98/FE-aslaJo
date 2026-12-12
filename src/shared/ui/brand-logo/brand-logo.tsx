import { cn } from '@/shared/lib/cn'

import { brandLogo } from './brand-logo-asset'

interface BrandLogoProps {
  /** Usually the association's name; pass '' only when a sibling already names it. */
  alt: string
  /** `colour` is the original green and black, for light backgrounds; `light` is all white. */
  tone?: 'colour' | 'light'
  /** Set the height here (e.g. h-12); the width follows the logo's proportions. */
  className?: string
}

export function BrandLogo({ alt, tone = 'colour', className }: BrandLogoProps) {
  return (
    <img
      src={brandLogo.src}
      width={brandLogo.width}
      height={brandLogo.height}
      alt={alt}
      decoding="async"
      className={cn('h-12 w-auto', tone === 'light' && 'brightness-0 invert', className)}
    />
  )
}
