import type { Picture } from '@/shared/assets'
import { useLocale } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { ResponsiveImage } from '@/shared/ui'

import { regions, type RegionId } from '../model/field-sessions'

/**
 * Bento layout for the home page, built from the real field-session photos.
 * `caption` tiles carry the region's name (and, when featured, its summary); the others are
 * photo-only. Grid columns follow the reading direction automatically.
 */
const layout: {
  region: RegionId
  photo: number
  className: string
  sizes: string
  caption?: 'full' | 'name'
}[] = [
  {
    region: 'aqaba',
    photo: 1,
    className: 'sm:col-span-2 lg:col-span-7 lg:row-span-2 lg:min-h-[34rem]',
    sizes: '(min-width: 1024px) 58vw, 100vw',
    caption: 'full',
  },
  {
    region: 'central-jordan-valley',
    photo: 0,
    className: 'lg:col-span-5',
    sizes: '(min-width: 1024px) 40vw, 50vw',
    caption: 'name',
  },
  {
    region: 'northern-jordan-valley',
    photo: 0,
    className: 'lg:col-span-5',
    sizes: '(min-width: 1024px) 40vw, 50vw',
    caption: 'name',
  },
  {
    region: 'northern-jordan-valley',
    photo: 2,
    className: 'lg:col-span-4',
    sizes: '(min-width: 1024px) 33vw, 50vw',
  },
  {
    region: 'aqaba',
    photo: 3,
    className: 'lg:col-span-8',
    sizes: '(min-width: 1024px) 66vw, 50vw',
  },
]

/** Glimpses from the field: real photos from the community sessions, for viewing only. */
export function FieldGallery({ className }: { className?: string }) {
  const { locale } = useLocale()

  return (
    <ul className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6', className)}>
      {layout.map(({ region: regionId, photo, className: itemClass, sizes, caption }) => {
        const region = regions.find((r) => r.id === regionId)
        const picture: Picture | undefined = region?.photos[photo] ?? region?.photos[0]
        if (!region || !picture) return null
        const copy = region.copy[locale]

        return (
          <li
            key={`${regionId}-${photo}`}
            className={cn(
              'group relative isolate flex min-h-64 overflow-hidden bg-deep text-deep-foreground',
              itemClass,
            )}
          >
            <ResponsiveImage
              picture={picture}
              alt={copy.photoAlt}
              sizes={sizes}
              pictureClassName="absolute inset-0 -z-10"
              className="size-full object-cover transition-transform duration-(--duration-slow) ease-(--ease-emphasized) group-hover:scale-105"
            />
            {caption && (
              <>
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-linear-to-t from-deep via-deep/45 to-deep/0"
                />
                <div className="mt-auto grid gap-2 p-6 sm:p-8">
                  <p className="text-title font-bold">{copy.name}</p>
                  {caption === 'full' && (
                    <p className="max-w-prose text-lead text-deep-muted-foreground">
                      {copy.summary}
                    </p>
                  )}
                </div>
              </>
            )}
          </li>
        )
      })}
    </ul>
  )
}
