import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router'

import {
  lcoyAlbum,
  lcoyBlueZone,
  lcoyContent,
  lcoyGreenZone,
  lcoyPhotos,
  ministryLogo,
  type LcoyPhoto,
} from '@/features/lcoy'
import { socialImage } from '@/shared/assets'
import { env } from '@/shared/config/env'
import { site } from '@/shared/config/site'
import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { JsonLd, usePageMeta } from '@/shared/seo'
import { Container, ResponsiveImage, Text } from '@/shared/ui'

const path = '/activities/lcoy'

const content = {
  ar: { back: 'العودة إلى الأنشطة' },
  en: { back: 'Back to activities' },
} satisfies Localized<{ back: string }>

/** Captioned conference photos, three to a row on large screens. */
function PhotoGrid({ photos }: { photos: LcoyPhoto[] }) {
  const { locale } = useLocale()
  return (
    <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map(({ id, photo, copy }) => (
        <li key={id}>
          <figure className="grid gap-3">
            <ResponsiveImage
              picture={photo}
              alt={copy[locale].alt}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              pictureClassName="block aspect-[3/2] overflow-hidden"
            />
            <figcaption className="font-bold">{copy[locale].caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}

export function LcoyPage() {
  const t = useCopy(content)
  const p = useCopy(lcoyContent)
  const { locale, to } = useLocale()

  usePageMeta({ title: p.name, description: p.about.body, path, image: socialImage })

  return (
    <>
      <JsonLd
        data={{
          '@type': 'Project',
          name: p.name,
          description: p.about.body,
          url: `${env.siteUrl}${to(path)}`,
          inLanguage: locale,
          parentOrganization: { '@type': 'NGO', name: site.legalName[locale] },
        }}
      />

      {/* ── Title, cover photo and the conference ───────────────────────── */}
      <section aria-labelledby="page-title" className="bg-surface py-14 lg:py-20">
        <Container className="grid gap-10">
          <Link
            to={to('/activities')}
            className="flex w-fit items-center gap-2 text-label text-muted-foreground hover:text-foreground [&_svg]:size-4 [&_svg[data-directional]]:ltr:-scale-x-100"
          >
            <ArrowRight aria-hidden data-directional />
            {t.back}
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <div className="grid max-w-3xl gap-4">
              <Text id="page-title" variant="heading" tone="emphasis" as="h1">
                {p.name}
              </Text>
              <Text variant="lead" tone="muted" className="text-start">
                {p.tagline}
              </Text>
            </div>
            <p className="flex items-center gap-2 text-label text-emphasis">
              <MapPin aria-hidden className="size-5" strokeWidth={1.75} />
              {p.place}
            </p>
          </div>

          <ResponsiveImage
            picture={lcoyPhotos.hero}
            alt={p.heroAlt}
            sizes="(min-width: 1280px) 80rem, 100vw"
            priority
            pictureClassName="block aspect-[4/3] overflow-hidden sm:aspect-[21/9]"
          />
        </Container>
      </section>

      {/* ── About ───────────────────────────────────────────────────────── */}
      <section aria-labelledby="about-title" className="bg-secondary/50 py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="grid gap-5">
            <Text id="about-title" variant="heading" tone="emphasis" as="h2">
              {p.about.title}
            </Text>
            <p className="text-start">{p.about.body}</p>
          </div>
          <ResponsiveImage
            picture={lcoyPhotos.about}
            alt={p.about.photoAlt}
            sizes="(min-width: 1024px) 45vw, 100vw"
            pictureClassName="block aspect-[3/2] overflow-hidden"
          />
        </Container>
      </section>

      {/* ── Blue Zone ───────────────────────────────────────────────────── */}
      <section aria-labelledby="blue-zone-title" className="bg-surface py-20 lg:py-24">
        <Container className="grid gap-10">
          <Text id="blue-zone-title" variant="heading" tone="emphasis" as="h2">
            {p.blueZone}
          </Text>
          <PhotoGrid photos={lcoyBlueZone} />
        </Container>
      </section>

      {/* ── Green Zone ──────────────────────────────────────────────────── */}
      <section
        aria-labelledby="green-zone-title"
        className="bg-inverse py-20 text-inverse-foreground lg:py-24"
      >
        <Container className="grid gap-10">
          <h2 id="green-zone-title" className="text-heading">
            {p.greenZone}
          </h2>
          <PhotoGrid photos={lcoyGreenZone} />
        </Container>
      </section>

      {/* ── Photo album ─────────────────────────────────────────────────── */}
      <section aria-labelledby="album-title" className="bg-surface py-20 lg:py-24">
        <Container className="grid gap-10">
          <Text id="album-title" variant="heading" tone="emphasis" as="h2">
            {p.album}
          </Text>
          <PhotoGrid photos={lcoyAlbum} />
        </Container>
      </section>

      {/* ── Partners ────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="partners-title"
        className="border-t border-border bg-surface py-14 lg:py-16"
      >
        <Container className="flex flex-wrap items-center gap-x-20 gap-y-8">
          <Text id="partners-title" variant="title" tone="emphasis" as="h2" className="font-bold">
            {p.partners}
          </Text>
          <img
            src={ministryLogo.src}
            width={ministryLogo.width}
            height={ministryLogo.height}
            alt={ministryLogo.name[locale]}
            loading="lazy"
            decoding="async"
            className="w-40"
          />
        </Container>
      </section>
    </>
  )
}
