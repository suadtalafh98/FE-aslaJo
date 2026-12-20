import { images, type Picture } from '@/shared/assets'
import { useLocale, type Localized } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { ResponsiveImage } from '@/shared/ui'

import { regions, type RegionId } from '../model/field-sessions'

interface TileCopy {
  name: string
  photoAlt: string
  summary?: string
}

/** Where a tile's photo and caption come from: a field-session region, or a one-off story. */
type TileSource =
  | {
      region: RegionId
      photo: number
      /** Caption to show in place of the region's name, on this tile only. */
      name?: Localized<string>
      /** Photo to show in place of the region's own `photos[photo]`, on this tile only. */
      picture?: Picture
    }
  | { key: string; picture: Picture; copy: Localized<TileCopy> }

/**
 * Home page "from the field" grid: a wide featured tile, then one captioned tile per
 * activity, two per row on wide screens. `caption` tiles carry the activity's name (and, when `full`, its summary); the
 * others are photo-only. Grid columns follow the reading direction automatically.
 */
const layout: (TileSource & {
  className: string
  sizes: string
  caption?: 'full' | 'name'
})[] = [
  {
    region: 'aqaba',
    photo: 1,
    picture: images.aqabaSession,
    className: 'sm:col-span-2 lg:col-span-12 lg:min-h-[34rem]',
    sizes: '100vw',
    caption: 'full',
  },
  {
    region: 'northern-jordan-valley',
    photo: 0,
    name: {
      ar: 'وادي الأردن الشمالي: تقييم ممارسات سوء التكيف',
      en: 'Northern Jordan Valley: Assessing Maladaptation Practices',
    },
    className: 'lg:col-span-6 lg:min-h-96',
    sizes: '(min-width: 640px) 50vw, 100vw',
    caption: 'name',
  },
  {
    key: 'irbid-agriculture',
    picture: images.irbidAgriculture,
    copy: {
      ar: {
        name: 'إربد: تمكين النساء العاملات في القطاع الزراعي',
        photoAlt:
          'مشاركات في زيارة ميدانية ضمن برنامج تمكين النساء العاملات في القطاع الزراعي في إربد',
      },
      en: {
        name: 'Irbid: Empowering Women Working in Agriculture',
        photoAlt:
          'Participants on a field visit in Irbid, part of the programme empowering women working in agriculture',
      },
    },
    className: 'lg:col-span-6 lg:min-h-96',
    sizes: '(min-width: 640px) 50vw, 100vw',
    caption: 'name',
  },
  {
    key: 'amman-lcoy-2025',
    picture: images.lcoyAmman,
    copy: {
      ar: {
        name: 'عمّان: مؤتمر الشباب المحلي للتغير المناخي LCOY 2025',
        photoAlt:
          'متحدث على المنصة أمام جمهور من الشباب في مؤتمر الشباب المحلي للتغير المناخي LCOY 2025 في عمّان',
      },
      en: {
        name: 'Amman: Local Conference of Youth on Climate Change (LCOY) 2025',
        photoAlt:
          'A speaker addresses a young audience at the Local Conference of Youth on Climate Change (LCOY) 2025 in Amman',
      },
    },
    className: 'lg:col-span-6 lg:min-h-96',
    sizes: '(min-width: 640px) 50vw, 100vw',
    caption: 'name',
  },
  {
    key: 'al-mashare-farmers',
    picture: images.mashareFarmers,
    copy: {
      ar: {
        name: 'المشارع: بناء قدرات المزارعين على آليات التكيف',
        photoAlt:
          'ميسّرة من أرض السنديان تتحدث إلى المشاركين خلال ورشة بناء قدرات المزارعين على آليات التكيف في المشارع',
      },
      en: {
        name: "Al-Mashare': Building Farmers' Capacity in Adaptation Mechanisms",
        photoAlt:
          "An Ard Al-Sindyan facilitator speaks with participants at a workshop building farmers' capacity in adaptation mechanisms in Al-Mashare'",
      },
    },
    className: 'lg:col-span-6 lg:min-h-96',
    sizes: '(min-width: 640px) 50vw, 100vw',
    caption: 'name',
  },
]

/** The photo, caption copy and React key for one tile, or null if its region photo is missing. */
function resolveTile(tile: TileSource, locale: keyof Localized<TileCopy>) {
  if ('key' in tile) {
    return { key: tile.key, picture: tile.picture, copy: tile.copy[locale] }
  }
  const region = regions.find((r) => r.id === tile.region)
  const picture: Picture | undefined =
    tile.picture ?? region?.photos[tile.photo] ?? region?.photos[0]
  if (!region || !picture) return null
  const copy = region.copy[locale]
  return {
    key: `${tile.region}-${tile.photo}`,
    picture,
    copy: tile.name ? { ...copy, name: tile.name[locale] } : copy,
  }
}

/** Glimpses from the field: real photos from the community sessions, for viewing only. */
export function FieldGallery({ className }: { className?: string }) {
  const { locale } = useLocale()

  return (
    <ul className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6', className)}>
      {layout.map((tile) => {
        const resolved = resolveTile(tile, locale)
        if (!resolved) return null
        const { key, picture, copy } = resolved
        const { className: itemClass, sizes, caption } = tile

        return (
          <li
            key={key}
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
                  {caption === 'full' && copy.summary && (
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
