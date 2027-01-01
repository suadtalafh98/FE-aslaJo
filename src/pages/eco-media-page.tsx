import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { ecoMediaContent, ecoMediaPhotos, ecoMediaStages, sparkittLogo } from '@/features/eco-media'
import { socialImage } from '@/shared/assets'
import { env } from '@/shared/config/env'
import { site } from '@/shared/config/site'
import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { JsonLd, usePageMeta } from '@/shared/seo'
import { Container, ResponsiveImage, Text } from '@/shared/ui'

const path = '/activities/eco-media'

const content = {
  ar: { back: 'العودة إلى الأنشطة', activities: 'ماذا نفّذنا', album: 'ألبوم الصور' },
  en: { back: 'Back to activities', activities: 'What we did', album: 'Photo album' },
} satisfies Localized<{ back: string; activities: string; album: string }>

const featuredStages = ecoMediaStages.filter((stage) => stage.featured)
const albumStages = ecoMediaStages.filter((stage) => !stage.featured)

export function EcoMediaPage() {
  const t = useCopy(content)
  const p = useCopy(ecoMediaContent)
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

      {/* ── Title and cover photo ───────────────────────── */}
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
          </div>

          <ResponsiveImage
            picture={ecoMediaPhotos.hero}
            alt={p.heroAlt}
            sizes="(min-width: 1280px) 80rem, 100vw"
            priority
            pictureClassName="block aspect-[4/3] overflow-hidden sm:aspect-[21/9]"
          />
        </Container>
      </section>

      {/* ── About     ───────────────────────────────────────────────────── */}
      <section aria-labelledby="about-title" className="bg-secondary/50 py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="grid gap-5">
            <Text id="about-title" variant="heading" tone="emphasis" as="h2">
              {p.about.title}
            </Text>
            <p className="text-start">{p.about.body}</p>
          </div>
          <ResponsiveImage
            picture={ecoMediaPhotos.about}
            alt={p.about.photoAlt}
            sizes="(min-width: 1024px) 45vw, 100vw"
            pictureClassName="block aspect-[3/2] overflow-hidden"
          />
        </Container>
      </section>

      {/* ── What we did ─────────────────────────────────────────────────── */}
      <section
        aria-labelledby="activities-title"
        className="bg-inverse py-20 text-inverse-foreground lg:py-24"
      >
        <Container className="grid gap-10">
          <h2 id="activities-title" className="text-heading">
            {t.activities}
          </h2>
          <ul className="grid gap-8 md:grid-cols-2">
            {featuredStages.map(({ id, photo, copy }) => (
              <li key={id} className="grid content-start gap-4">
                <ResponsiveImage
                  picture={photo}
                  alt={copy[locale].photoAlt}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  pictureClassName="block aspect-[16/9] overflow-hidden"
                />
                <h3 className="text-title font-bold text-highlight">{copy[locale].title}</h3>
                <p className="text-start text-inverse-muted-foreground">{copy[locale].body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Photo album ─────────────────────────────────────────────────── */}
      <section aria-labelledby="album-title" className="bg-surface py-20 lg:py-24">
        <Container className="grid gap-8">
          <Text id="album-title" variant="heading" tone="emphasis" as="h2">
            {t.album}
          </Text>
          <ul className="grid gap-6 sm:grid-cols-3">
            {albumStages.map(({ id, photo, cropTop, copy }) => (
              <li key={id}>
                <figure className="grid gap-3">
                  <ResponsiveImage
                    picture={photo}
                    alt={copy[locale].photoAlt}
                    sizes="(min-width: 640px) 33vw, 100vw"
                    pictureClassName="block aspect-[4/3] overflow-hidden"
                    className={cropTop ? 'object-top' : undefined}
                  />
                  <figcaption className="text-label text-emphasis">{copy[locale].label}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Partners ────────────────────────────────────────────────────── */}
      <section aria-labelledby="partners-title" className="py-14 lg:py-16">
        <Container className="flex flex-wrap items-center gap-x-20 gap-y-8">
          <Text id="partners-title" variant="title" tone="emphasis" as="h2" className="font-bold">
            {p.partners}
          </Text>
          <img
            src={sparkittLogo.src}
            width={sparkittLogo.width}
            height={sparkittLogo.height}
            alt={sparkittLogo.name}
            loading="lazy"
            decoding="async"
            className="w-44"
          />
        </Container>
      </section>
    </>
  )
}
