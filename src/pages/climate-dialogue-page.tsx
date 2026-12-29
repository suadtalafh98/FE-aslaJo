import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { dialogueContent, dialogueHero, dialogueSessions } from '@/features/climate-dialogue'
import { socialImage } from '@/shared/assets'
import { env } from '@/shared/config/env'
import { site } from '@/shared/config/site'
import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { JsonLd, usePageMeta } from '@/shared/seo'
import { Container, Text } from '@/shared/ui'

import { PhotoSlot } from './components/photo-slot'

const path = '/activities/climate-dialogue'

const content = {
  ar: { back: 'العودة إلى الأنشطة' },
  en: { back: 'Back to activities' },
} satisfies Localized<{ back: string }>

/** Day, month and year with Western digits in both languages, as in the design. */
function formatDate(date: string, locale: 'ar' | 'en') {
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-JO-u-nu-latn' : 'en-GB', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${date}T12:00:00Z`))
}

export function ClimateDialoguePage() {
  const t = useCopy(content)
  const p = useCopy(dialogueContent)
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

      {/* ── Title and cover photo ───────────────────────────────────────── */}
      <section aria-labelledby="page-title" className="bg-surface py-14 lg:py-20">
        <Container className="grid gap-10">
          <Link
            to={to('/activities')}
            className="flex w-fit items-center gap-2 text-label text-muted-foreground hover:text-foreground [&_svg]:size-4 [&_svg[data-directional]]:ltr:-scale-x-100"
          >
            <ArrowRight aria-hidden data-directional />
            {t.back}
          </Link>

          <div className="grid max-w-3xl gap-4">
            <Text id="page-title" variant="display" as="h1" className="text-balance">
              {p.name}
            </Text>
            <Text variant="lead" tone="muted">
              {p.tagline}
            </Text>
          </div>

          <PhotoSlot
            picture={dialogueHero}
            alt={p.heroAlt}
            placeholder={p.placeholders.hero}
            sizes="(min-width: 1280px) 80rem, 100vw"
            priority
            className="aspect-[4/3] sm:aspect-[21/9]"
          />
        </Container>
      </section>

      {/* ── About ───────────────────────────────────────────────────────── */}
      <section aria-labelledby="about-title" className="bg-surface pb-20 lg:pb-28">
        <Container className="grid gap-5">
          <Text id="about-title" variant="heading" as="h2" className="max-w-3xl text-balance">
            {p.about.title}
          </Text>
          <p className="max-w-3xl">{p.about.body}</p>
        </Container>
      </section>

      {/* ── Sessions ────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="sessions-title"
        className="bg-inverse py-20 text-inverse-foreground lg:py-24"
      >
        <Container className="grid gap-10">
          <h2 id="sessions-title" className="text-heading">
            {p.sessions.title}
          </h2>
          <ol className="grid gap-16">
            {dialogueSessions.map((session, index) => {
              const copy = session.copy[locale]
              return (
                <li key={session.id} className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
                  <PhotoSlot
                    picture={session.photo}
                    alt={copy.photoAlt}
                    placeholder={copy.photoPlaceholder}
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="aspect-[4/3] lg:aspect-auto lg:h-full"
                  />
                  <article
                    aria-labelledby={`session-${session.id}`}
                    className="grid content-start gap-4"
                  >
                    <p className="text-caption text-inverse-muted-foreground">
                      {p.sessions.session(index + 1)}
                      {' · '}
                      {session.date ? (
                        <time dateTime={session.date}>{formatDate(session.date, locale)}</time>
                      ) : (
                        p.placeholders.date
                      )}
                      {' · '}
                      {session.place?.[locale] ?? p.placeholders.place}
                    </p>
                    <h3
                      id={`session-${session.id}`}
                      className="text-subheading font-bold text-balance"
                    >
                      {copy.title}
                    </h3>
                    <p>{copy.body}</p>
                    <p className="text-caption text-inverse-muted-foreground">
                      {p.sessions.participants} {copy.participants}
                    </p>
                    <div className="mt-2 grid gap-3">
                      <h4 className="text-body font-bold">{p.sessions.outcomes}</h4>
                      <ul className="border-t border-inverse-foreground/25">
                        {copy.outcomes.map((outcome) => (
                          <li key={outcome} className="border-b border-inverse-foreground/25 py-3">
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </li>
              )
            })}
          </ol>
        </Container>
      </section>
    </>
  )
}
