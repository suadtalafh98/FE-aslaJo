import { cva, type VariantProps } from 'class-variance-authority'
import type { LucideIcon, LucideProps } from 'lucide-react'

import { cn } from '@/shared/lib/cn'

const iconVariants = cva('shrink-0', {
  variants: {
    size: { sm: 'size-4', md: 'size-5', lg: 'size-6' },
  },
  defaultVariants: { size: 'md' },
})

export interface IconProps extends Omit<LucideProps, 'size'>, VariantProps<typeof iconVariants> {
  /** Any lucide-react icon: `import { Search } from 'lucide-react'`. Import icons one by one so unused ones are tree-shaken. */
  icon: LucideIcon
  /** Accessible name. Omit for decorative icons next to visible text — they are then hidden from screen readers. */
  label?: string
}

export function Icon({ icon: IconComponent, label, size, className, ...props }: IconProps) {
  return (
    <IconComponent
      className={cn(iconVariants({ size }), className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...props}
    />
  )
}
