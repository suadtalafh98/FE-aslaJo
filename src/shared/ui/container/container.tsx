import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/cn'

type ContainerElement = 'div' | 'section' | 'header' | 'footer' | 'nav'

export interface ContainerProps extends ComponentProps<'div'> {
  as?: ContainerElement
}

/** Page-width wrapper with the site's gutters. One definition, so every section lines up. */
export function Container({ as: Component = 'div', className, ...props }: ContainerProps) {
  return (
    <Component
      className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10', className)}
      {...props}
    />
  )
}
