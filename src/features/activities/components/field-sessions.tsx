import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'

import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  IconButton,
  ResponsiveImage,
  Text,
} from '@/shared/ui'

import { regionSearch, useActivitiesView } from '../hooks/use-activities-view'
import { regions, type Region, type RegionId } from '../model/field-sessions'

/** Photos shown per region before "Show all"; keeps the page short on mobile. */
const INITIAL_COUNT = 6

const content = {
  ar: {
    filtersLabel: 'تصفية الجلسات حسب المحافظة',
    all: 'كل المحافظات',
    photos: (n: number) =>
      n === 1 ? 'صورة واحدة' : n === 2 ? 'صورتان' : n <= 10 ? `${n} صور` : `${n} صورة`,
    showAll: (n: number) => `عرض كل الصور (${n})`,
    showLess: 'عرض أقل',
    position: (i: number, n: number) => `صورة ${i} من ${n}`,
    open: (alt: string, i: number, n: number) => `${alt}، صورة ${i} من ${n}، تكبير`,
    previous: 'الصورة السابقة',
    next: 'الصورة التالية',
  },
  en: {
    filtersLabel: 'Filter sessions by governorate',
    all: 'All governorates',
    photos: (n: number) => (n === 1 ? '1 photo' : `${n} photos`),
    showAll: (n: number) => `Show all photos (${n})`,
    showLess: 'Show fewer',
    position: (i: number, n: number) => `Photo ${i} of ${n}`,
    open: (alt: string, i: number, n: number) => `${alt}, photo ${i} of ${n}, enlarge`,
    previous: 'Previous photo',
    next: 'Next photo',
  },
} satisfies Localized<{
  filtersLabel: string
  all: string
  photos: (count: number) => string
  showAll: (count: number) => string
  showLess: string
  position: (index: number, count: number) => string
  open: (alt: string, index: number, count: number) => string
  previous: string
  next: string
}>

function Lightbox({
  region,
  index,
  onIndexChange,
  onClose,
}: {
  region: Region
  index: number | null
  onIndexChange: (index: number) => void
  onClose: () => void
}) {
  const t = useCopy(content)
  const copy = useCopy(region.copy)
  const { dir } = useLocale()
  const count = region.photos.length
  const photo = index === null ? undefined : region.photos[index]

  const step = (delta: number) => {
    if (index !== null) onIndexChange((index + delta + count) % count)
  }

  // Arrow keys follow the reading direction: in RTL the "next" photo is on the left.
  const onKeyDown = (event: KeyboardEvent) => {
    const forward = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const backward = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft'
    if (event.key === forward) step(1)
    else if (event.key === backward) step(-1)
  }

  return (
    <Dialog open={photo !== undefined} onOpenChange={(open) => !open && onClose()}>
      {photo && index !== null && (
        <DialogContent
          onKeyDown={onKeyDown}
          className="max-h-[calc(100dvh-2rem)] max-w-6xl gap-3 border-0 bg-deep p-3 text-deep-foreground sm:p-4 [&>button:last-child]:text-deep-foreground"
        >
          <div className="flex items-baseline gap-3 pe-8">
            <DialogTitle className="text-label">{copy.name}</DialogTitle>
            <DialogDescription className="text-deep-muted-foreground">
              {t.position(index + 1, count)}
            </DialogDescription>
          </div>

          <div className="relative grid min-h-0 place-items-center">
            <ResponsiveImage
              key={photo.img.src}
              picture={photo}
              alt={copy.photoAlt}
              sizes="(min-width: 1200px) 1150px, 100vw"
              loading="eager"
              pictureClassName="grid min-h-0 place-items-center"
              className="max-h-[calc(100dvh-8rem)] w-auto object-contain"
            />
            {count > 1 && (
              <>
                <IconButton
                  icon={dir === 'rtl' ? ChevronRight : ChevronLeft}
                  aria-label={t.previous}
                  variant="light"
                  onClick={() => step(-1)}
                  className="absolute start-2 top-1/2 -translate-y-1/2 opacity-90"
                />
                <IconButton
                  icon={dir === 'rtl' ? ChevronLeft : ChevronRight}
                  aria-label={t.next}
                  variant="light"
                  onClick={() => step(1)}
                  className="absolute end-2 top-1/2 -translate-y-1/2 opacity-90"
                />
              </>
            )}
          </div>
        </DialogContent>
      )}
    </Dialog>
  )
}

function RegionGallery({
  region,
  headingLevel: Heading,
  showAll = false,
}: {
  region: Region
  headingLevel: 'h2' | 'h3'
  /** Skip the "Show all" step, e.g. when this is the only governorate on screen. */
  showAll?: boolean
}) {
  const t = useCopy(content)
  const copy = useCopy(region.copy)
  const [expanded, setExpanded] = useState(showAll)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const count = region.photos.length
  const visible = expanded ? region.photos : region.photos.slice(0, INITIAL_COUNT)
  const headingId = `region-${region.id}`
  const listId = `${headingId}-photos`

  return (
    <section aria-labelledby={headingId} className="grid gap-6">
      <header className="grid gap-2">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <Heading id={headingId} className="text-subheading font-bold text-emphasis">
            {copy.name}
          </Heading>
          <Text variant="label" tone="muted">
            {t.photos(count)}
          </Text>
        </div>
        <Text tone="muted" className="max-w-prose">
          {copy.summary}
        </Text>
      </header>

      <ul id={listId} className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {visible.map((photo, i) => (
          <li key={photo.img.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={t.open(copy.photoAlt, i + 1, count)}
              className="group block w-full cursor-zoom-in overflow-hidden rounded-md bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ResponsiveImage
                picture={photo}
                alt=""
                sizes="(min-width: 1024px) 400px, 50vw"
                className="h-auto transition-transform duration-(--duration-slow) ease-(--ease-emphasized) group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </button>
          </li>
        ))}
      </ul>

      {count > INITIAL_COUNT && (
        <div>
          <Button
            variant="outline"
            aria-expanded={expanded}
            aria-controls={listId}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? t.showLess : t.showAll(count)}
          </Button>
        </div>
      )}

      <Lightbox
        region={region}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  )
}

function RegionChip({
  region,
  selected,
  label,
}: {
  region: RegionId | null
  selected: boolean
  label: string
}) {
  return (
    <li>
      <Link
        to={{ search: regionSearch(region) }}
        replace
        preventScrollReset
        aria-current={selected ? 'true' : undefined}
        className={cn(
          'inline-flex min-h-11 items-center rounded-full border px-5 text-label transition-colors duration-(--duration-fast)',
          selected
            ? 'border-primary bg-primary text-primary-foreground'
            : 'border-border-strong/50 text-foreground hover:border-border-strong hover:bg-muted',
        )}
      >
        {label}
      </Link>
    </li>
  )
}

/**
 * Photo archive of awareness sessions, one gallery per governorate. The governorate
 * filter is plain links (?tab=sessions&region=…), so it works before JavaScript loads
 * and every view is shareable. Photos open in an accessible lightbox.
 */
export function FieldSessions({
  headingLevel = 'h3',
  className,
}: {
  headingLevel?: 'h2' | 'h3'
  className?: string
}) {
  const t = useCopy(content)
  const { locale } = useLocale()
  const { region: selected } = useActivitiesView()
  const visible = selected ? regions.filter((r) => r.id === selected) : regions
  const total = visible.reduce((sum, r) => sum + r.photos.length, 0)

  return (
    <div className={cn('grid gap-10', className)}>
      <nav aria-label={t.filtersLabel}>
        <ul className="flex flex-wrap gap-3">
          <RegionChip region={null} selected={selected === null} label={t.all} />
          {regions.map((region) => (
            <RegionChip
              key={region.id}
              region={region.id}
              selected={selected === region.id}
              label={region.copy[locale].name}
            />
          ))}
        </ul>
      </nav>

      <p aria-live="polite" className="text-label text-muted-foreground">
        {t.photos(total)}
      </p>

      <div className="grid gap-14">
        {visible.map((region) => (
          <RegionGallery
            // Remount when the filter changes so `showAll` re-seeds the expanded state.
            key={`${region.id}:${selected ?? 'all'}`}
            region={region}
            headingLevel={headingLevel}
            showAll={selected !== null}
          />
        ))}
      </div>
    </div>
  )
}
