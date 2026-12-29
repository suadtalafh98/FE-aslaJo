import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import {
  muntijatAlbum,
  muntijatContent,
  muntijatDetails,
  muntijatFacts,
  muntijatPartners,
  muntijatPhotos,
} from '@/features/muntijat'
import { socialImage } from '@/shared/assets'
import { env } from '@/shared/config/env'
import { site } from '@/shared/config/site'
import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { JsonLd, usePageMeta } from '@/shared/seo'
import { Container, Text } from '@/shared/ui'

import { PhotoSlot } from './components/photo-slot'

const path = '/activities/muntijat'

const content = {
  ar: { back: 'العودة إلى الأنشطة' },
  en: { back: 'Back to activities' },
} satisfies Localized<{ back: string }>

export function MuntijatPage() {
  const t = useCopy(content)
  const p = useCopy(muntijatContent)
  const { locale, to } = useLocale()
  const numbers = new Intl.NumberFormat('en')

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

      {/* ── Title, cover photo and key figures ──────────────────────────── */}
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
              <Text id="page-title" variant="display" as="h1">
                {p.name}
              </Text>
              <Text variant="lead" tone="muted">
                {p.tagline}
              </Text>
            </div>
            <div className="grid gap-1 text-label">
              <p>{muntijatDetails.date?.[locale] ?? p.placeholders.date}</p>
              <p>{muntijatDetails.region?.[locale] ?? p.placeholders.region}</p>
            </div>
          </div>

          <PhotoSlot
            tone="earth"
            picture={muntijatPhotos.hero}
            alt={p.photoAlt.hero}
            placeholder={p.placeholders.photos.hero}
            sizes="(min-width: 1280px) 80rem, 100vw"
            priority
            className="aspect-[4/3] sm:aspect-[21/9]"
          />

          <dl className="grid gap-8 sm:grid-cols-3">
            {muntijatFacts.map(({ key, value }) => (
              <div key={key} className="grid content-start gap-2">
                <dt className="order-2 text-muted-foreground">{p.facts[key]}</dt>
                <dd className="order-1 text-heading font-bold text-earth tabular-nums">
                  {value === null ? '[ ]' : numbers.format(value)}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ── About ───────────────────────────────────────────────────────── */}
      <section aria-labelledby="about-title" className="bg-surface pb-20 lg:pb-28">
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="grid gap-5">
            <Text id="about-title" variant="heading" as="h2" className="max-w-md">
              {p.about.title}
            </Text>
            <p>{p.about.body}</p>
            <p>{muntijatDetails.reason?.[locale] ?? p.placeholders.reason}</p>
          </div>
          <PhotoSlot
            tone="earth"
            picture={muntijatPhotos.compost}
            alt={p.photoAlt.compost}
            placeholder={p.placeholders.photos.compost}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[16/9]"
          />
        </Container>
      </section>

      {/* ── What we did ─────────────────────────────────────────────────── */}
      <section
        aria-labelledby="activities-title"
        className="bg-earth py-20 text-earth-foreground lg:py-24"
      >
        <Container className="grid gap-10">
          <h2 id="activities-title" className="text-heading">
            {p.activities.title}
          </h2>
          <ul className="grid gap-8 md:grid-cols-2">
            {(['training', 'making'] as const).map((key) => (
              <li key={key} className="grid gap-4">
                <PhotoSlot
                  tone="earth"
                  picture={muntijatPhotos[key]}
                  alt={p.photoAlt[key]}
                  placeholder={p.placeholders.photos[key]}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="aspect-[16/9]"
                />
                <h3 className="text-title font-bold">{p.activities[key]}</h3>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Photo album ─────────────────────────────────────────────────── */}
      <section aria-labelledby="album-title" className="bg-surface py-20 lg:py-28">
        <Container className="grid gap-8">
          <Text id="album-title" variant="heading" as="h2">
            {p.album.title}
          </Text>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {muntijatAlbum.map((picture, index) => (
              <li key={index}>
                <PhotoSlot
                  tone="earth"
                  picture={picture}
                  alt={`${p.name}: ${p.album.photo(index + 1)}`}
                  placeholder={p.album.photo(index + 1)}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="aspect-[4/3]"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Partners ────────────────────────────────────────────────────── */}
      <section aria-labelledby="partners-title" className="py-14 lg:py-16">
        <Container className="flex flex-wrap items-center gap-x-20 gap-y-8">
          <Text id="partners-title" variant="title" as="h2" className="max-w-40 font-bold">
            {p.partners.title}
          </Text>
          <ul className="flex flex-wrap gap-4">
            {muntijatPartners.map(({ role, logo }) => (
              <li
                key={role}
                className="grid h-28 w-44 place-items-center bg-surface p-4 text-center text-caption text-muted-foreground"
              >
                {logo ? (
                  <img
                    src={logo.src}
                    width={logo.width}
                    height={logo.height}
                    alt={logo.name[locale]}
                    loading="lazy"
                    decoding="async"
                    className="max-h-20 w-auto object-contain"
                  />
                ) : (
                  p.placeholders.logos[role]
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
