import type { Picture } from '@/shared/assets'
import { cn } from '@/shared/lib/cn'
import { ResponsiveImage } from '@/shared/ui'

/** A project photo, or a labelled placeholder of the same size until the photo is supplied. */
export function PhotoSlot({
  picture,
  alt,
  placeholder,
  sizes,
  priority,
  tone = 'green',
  className,
}: {
  picture: Picture | null
  alt: string
  placeholder: string
  sizes: string
  priority?: boolean
  /** Colour of the placeholder label. */
  tone?: 'green' | 'earth'
  /** Sets the size of both the photo and the placeholder. */
  className?: string
}) {
  if (picture) {
    return (
      <ResponsiveImage
        picture={picture}
        alt={alt}
        sizes={sizes}
        priority={priority}
        pictureClassName={cn('block overflow-hidden', className)}
      />
    )
  }
  return (
    <div
      className={cn(
        'grid place-items-center bg-muted p-4 text-center text-label',
        tone === 'earth' ? 'text-earth' : 'text-emphasis',
        className,
      )}
    >
      {placeholder}
    </div>
  )
}
