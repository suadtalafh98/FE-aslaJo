import type { ReactNode } from 'react'

import { cn } from '@/shared/lib/cn'
import { Eyebrow, Text } from '@/shared/ui'

interface SectionIntroProps {
  /** id for the heading, so the <section> can use aria-labelledby. */
  id: string
  eyebrow: string
  title: ReactNode
  children?: ReactNode
  className?: string
}

/** Eyebrow + large section heading (+ optional intro), the rhythm every section starts with. */
export function SectionIntro({ id, eyebrow, title, children, className }: SectionIntroProps) {
  return (
    <div className={cn('grid gap-5', className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Text id={id} variant="heading" tone="emphasis" as="h2">
        {title}
      </Text>
      {children}
    </div>
  )
}
