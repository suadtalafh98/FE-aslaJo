import type { ReactNode } from 'react'

import type { Picture } from '@/shared/assets'
import { cn } from '@/shared/lib/cn'
import { Container, Eyebrow, ResponsiveImage, TreeRings } from '@/shared/ui'

interface PageHeroProps {
  picture: Picture
  /** Decorative backdrop: "" keeps it out of the accessibility tree. */
  alt?: string
  /** Shown above the eyebrow, e.g. a back link. */
  kicker?: ReactNode
  eyebrow: string
  title: ReactNode
  children?: ReactNode
  className?: string
}

/** Photo banner at the top of inner pages. The photo is the LCP element, so it loads with priority. */
export function PageHero({
  picture,
  alt = '',
  kicker,
  eyebrow,
  title,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className={cn('relative isolate overflow-hidden bg-deep text-inverse-foreground', className)}
    >
      <ResponsiveImage
        picture={picture}
        alt={alt}
        sizes="100vw"
        priority
        pictureClassName="absolute inset-0 -z-20"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-deep/65" />
      <TreeRings className="absolute -start-24 -top-24 -z-10 size-[26rem] text-inverse-foreground/20" />

      <Container className="grid gap-6 py-24 sm:py-32 lg:py-40">
        {kicker}
        <Eyebrow tone="inverse">{eyebrow}</Eyebrow>
        <h1 id="page-title" className="max-w-4xl text-heading">
          {title}
        </h1>
        {children}
      </Container>
    </section>
  )
}
