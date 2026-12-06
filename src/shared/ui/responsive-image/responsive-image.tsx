import type { ComponentProps } from 'react'

import type { Picture } from '@/shared/assets'
import { cn } from '@/shared/lib/cn'

/** Best format first: the browser takes the first <source> it supports. */
const FORMAT_ORDER = ['avif', 'webp'] as const

export interface ResponsiveImageProps extends Omit<
  ComponentProps<'img'>,
  'src' | 'srcSet' | 'width' | 'height' | 'alt'
> {
  picture: Picture
  /** Required. Describe the image, or pass "" for purely decorative images. */
  alt: string
  /** How wide the image is rendered, so the browser picks the right file. */
  sizes: string
  /** Above-the-fold (LCP) image: load eagerly with high priority. Use once per page. */
  priority?: boolean
  /** Classes for the <picture> wrapper (layout); `className` styles the <img>. */
  pictureClassName?: string
}

/**
 * Optimised, responsive image: AVIF → WebP → JPEG, multiple widths, intrinsic
 * width/height so it never shifts the layout, lazy-loaded below the fold.
 *
 * <ResponsiveImage picture={images.roots} alt="…" sizes="(min-width: 1024px) 40vw, 100vw" />
 */
export function ResponsiveImage({
  picture,
  alt,
  sizes,
  priority = false,
  className,
  pictureClassName,
  ...props
}: ResponsiveImageProps) {
  return (
    <picture className={pictureClassName}>
      {FORMAT_ORDER.map((format) => {
        const srcSet = picture.sources[format]
        return srcSet ? (
          <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
        ) : null
      })}
      <img
        src={picture.img.src}
        srcSet={picture.sources.jpg ?? picture.sources.jpeg}
        sizes={sizes}
        width={picture.img.w}
        height={picture.img.h}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        className={cn('size-full object-cover', className)}
        {...props}
      />
    </picture>
  )
}
