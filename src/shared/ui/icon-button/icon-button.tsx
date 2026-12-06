import type { LucideIcon } from 'lucide-react'

import { cn } from '@/shared/lib/cn'

import { Button, type ButtonProps } from '../button'
import { Icon } from '../icon'

export interface IconButtonProps extends Omit<ButtonProps, 'size' | 'children' | 'asChild'> {
  icon: LucideIcon
  /** Required: an icon-only button has no visible text, so this is its accessible name. */
  'aria-label': string
  size?: 'sm' | 'md'
}

/**
 * Button that shows only an icon. The label is a required prop so it can never
 * ship without an accessible name. Hit area is 32px (sm) or 40px (md).
 * <IconButton icon={Trash2} aria-label="Delete order" variant="ghost" />
 */
export function IconButton({
  icon,
  size = 'md',
  variant = 'ghost',
  className,
  ...props
}: IconButtonProps) {
  return (
    <Button
      size="icon"
      variant={variant}
      className={cn(size === 'sm' && 'size-8', className)}
      {...props}
    >
      <Icon icon={icon} size={size === 'sm' ? 'sm' : 'md'} />
    </Button>
  )
}
