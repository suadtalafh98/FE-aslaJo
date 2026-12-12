import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import {
  PartnerLogos,
  projectContent,
  projectPhotos,
  projectSocialImage,
} from '@/features/adaptlab'
import { briefStats } from '@/features/policy-brief'
import { env } from '@/shared/config/env'
import { site } from '@/shared/config/site'
import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { JsonLd, usePageMeta } from '@/shared/seo'
import {
  Button,
  buttonVariants,
  Container,
  LeafOutline,
  OrnamentalNumber,
  ResponsiveImage,
  Stat,
  Text,
  TreeRings,
} from '@/shared/ui'

import { PageHero } from './components/page-hero'
import { PolicyBriefBanner } from './components/policy-brief-banner'
import { SectionIntro } from './components/section-intro'

const path = '/activities/adaptlab-youth'

/** In-page sections, in reading order: ids double as anchors for the "On this page" menu. */
const sectionIds = ['why', 'objectives', 'methodology', 'phases', 'ceremony', 'partners'] as const
type SectionId = (typeof sectionIds)[number]

interface PageCopy {
  meta: { title: string; description: string }
  back: string
  eyebrow: string
  readBrief: string
  seePhases: string
  onThisPage: string
  nav: Record<SectionId, string>
  eyebrows: Record<Exclude<SectionId, 'partners'>, string> & { implementer: string }
  facts: {
    label: string
    youth: string
    farmers: string
    areas: string
    recommendations: string
    source: string
  }
  phaseBriefLink: string
  aboutLink: string
  partnersTitle: string
}

const content = {
  ar: {
    meta: {
      title: 'مشروع AdaptLab Youth: الشباب في العمل المناخي',
      description:
        'مشروع تنفذه أرض السنديان بدعم من مؤسسة آنا ليند: رصد ممارسات التكيف الزراعي في الأردن، واستكشاف مخاطر سوء التكيف، وتحويل التجارب المحلية إلى توصيات سياساتية.',
    },
    back: 'العودة إلى الأنشطة',
    eyebrow: 'مشروع',
    readBrief: 'اقرأ موجز السياسات',
    seePhases: 'مراحل المشروع',
    onThisPage: 'في هذه الصفحة',
    nav: {
      why: 'لماذا المشروع',
      objectives: 'الأهداف',
      methodology: 'المنهجية',
      phases: 'المراحل',
      ceremony: 'الحفل الختامي',
      partners: 'الشركاء',
    },
    eyebrows: {
      why: 'الفكرة',
      objectives: 'ما نسعى إليه',
      methodology: 'كيف عملنا',
      phases: 'خطوة بخطوة',
      ceremony: 'الختام',
      implementer: 'الجهة المنفذة',
    },
    facts: {
      label: 'المشروع بالأرقام',
      youth: 'شاباً وشابة تدرّبوا على التكيّف وسوء التكيّف والعمل الميداني',
      farmers: 'استجابة مؤهلة من المزارعين في الاستبيان الميداني',
      areas: 'مناطق ميدانية: وادي عربة، عمّان، المشارع، الرمثا',
      recommendations: 'توصيات سياساتية في موجز السياسات',
      source: 'المصدر: عرض الحفل الختامي وموجز السياسات.',
    },
    phaseBriefLink: 'اقرأ موجز السياسات',
    aboutLink: 'تعرّف على أرض السنديان',
    partnersTitle: 'الشركاء',
  },
  en: {
    meta: {
      title: 'AdaptLab Youth: Youth in Climate Action',
      description:
        'A project by Ard Al-Sindyan, supported by the Anna Lindh Foundation: documenting agricultural adaptation in Jordan, exploring maladaptation risks, and turning local experience into policy recommendations.',
    },
    back: 'Back to activities',
    eyebrow: 'Project',
    readBrief: 'Read the policy brief',
    seePhases: 'Project phases',
    onThisPage: 'On this page',
    nav: {
      why: 'Why this project',
      objectives: 'Objectives',
      methodology: 'Methodology',
      phases: 'Phases',
      ceremony: 'Closing ceremony',
      partners: 'Partners',
    },
    eyebrows: {
      why: 'The idea',
      objectives: 'What we set out to do',
      methodology: 'How we worked',
      phases: 'Step by step',
      ceremony: 'Closing',
      implementer: 'Implementing organisation',
    },
    facts: {
      label: 'The project in numbers',
      youth: 'young women and men trained in adaptation, maladaptation and fieldwork',
      farmers: 'qualified responses from farmers in the field survey',
      areas: 'field areas: Wadi Araba, Amman, Al-Mashare’ and Ramtha',
      recommendations: 'policy recommendations in the policy brief',
      source: 'Source: the closing-ceremony presentation and the policy brief.',
    },
    phaseBriefLink: 'Read the policy brief',
    aboutLink: 'About Ard Al-Sindyan',
    partnersTitle: 'Partners',
  },
} satisfies Localized<PageCopy>

/** Figures stated in the presentation (youth trained) and the policy brief (the rest). */
const facts = [
  { key: 'youth', value: 10 },
  { key: 'farmers', value: briefStats.respondents },
  { key: 'areas', value: 4 },
  { key: 'recommendations', value: 8 },
] as const

/** The figures count up one after another, left to right in reading order. */
const STAT_STAGGER_MS = 150

/** Phase 4 produced the policy brief: its card links there. */
const BRIEF_PHASE_INDEX = 3

export function AdaptLabYouthPage() {
  const t = useCopy(content)
  const p = useCopy(projectContent)
  const { locale, to } = useLocale()
  usePageMeta({ ...t.meta, path, image: projectSocialImage })

  const forward = <ArrowLeft aria-hidden data-directional />
  const back = <ArrowRight aria-hidden data-directional />

  return (
    <>
      <JsonLd
        data={{
          '@type': 'Project',
          name: `${p.name} – ${p.tagline}`,
          description: t.meta.description,
          url: `${env.siteUrl}${to(path)}`,
          inLanguage: locale,
          parentOrganization: { '@type': 'NGO', name: site.legalName[locale] },
          funder: { '@type': 'Organization', name: p.partners.logos.annaLindh },
        }}
      />

      <PageHero
        picture={projectPhotos.hero}
        alt={p.photoAlt.hero}
        eyebrow={t.eyebrow}
        title={
          <>
            <span lang="en" className="block">
              {p.name}
            </span>
            <span className="mt-2 block text-subheading text-inverse-muted-foreground">
              {p.tagline}
            </span>
          </>
        }
        kicker={
          <Link
            to={to('/activities')}
            className="flex w-fit items-center gap-2 text-label text-inverse-muted-foreground hover:text-inverse-foreground [&_svg]:size-4 [&_svg[data-directional]]:ltr:-scale-x-100"
          >
            {back}
            {t.back}
          </Link>
        }
      >
        <div className="grid gap-1 border-s-2 border-accent ps-4 text-inverse-muted-foreground">
          <p>{p.implementedBy}</p>
          <p>{p.supportedBy}</p>
        </div>
        <div className="mt-2 flex flex-wrap gap-3">
          <Button asChild variant="light" size="lg">
            <Link to={to('/activities/policy-brief')}>
              {t.readBrief}
              {forward}
            </Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <a href="#phases">{t.seePhases}</a>
          </Button>
        </div>
      </PageHero>

      {/* ── Key figures + on-page menu ─────────────────────────────────── */}
      <section aria-labelledby="facts-title" className="border-b border-border bg-muted py-12">
        <Container className="grid gap-10">
          <h2 id="facts-title" className="sr-only">
            {t.facts.label}
          </h2>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {facts.map((fact, index) => (
              <Stat
                key={fact.key}
                value={fact.value}
                label={t.facts[fact.key]}
                delay={index * STAT_STAGGER_MS}
              />
            ))}
          </dl>
          <p className="text-caption text-muted-foreground">{t.facts.source}</p>

          <nav aria-labelledby="on-this-page" className="grid gap-3 border-t border-border pt-8">
            <h2 id="on-this-page" className="text-label font-bold">
              {t.onThisPage}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {sectionIds.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* ── Why ─────────────────────────────────────────────────────────── */}
      <section id="why" aria-labelledby="why-title" className="py-24 lg:py-32">
        <Container className="grid gap-14">
          <SectionIntro id="why-title" eyebrow={t.eyebrows.why} title={p.why.title} />

          <ol className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
            {p.why.items.map((item, index) => (
              <li key={item.title} className="grid content-start gap-5 bg-surface p-8 lg:p-10">
                <OrnamentalNumber
                  value={index + 1}
                  className="text-heading leading-none font-bold text-accent"
                />
                <h3 className="text-title font-bold">{item.title}</h3>
                <p className="text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>

          <blockquote className="relative isolate overflow-hidden rounded-3xl bg-deep p-8 text-deep-foreground sm:p-12 lg:p-16">
            <LeafOutline className="absolute -end-4 -bottom-6 -z-10 h-48 text-deep-foreground/15" />
            <p className="max-w-4xl text-start text-subheading font-bold">{p.why.conclusion}</p>
          </blockquote>
        </Container>
      </section>

      {/* ── Objectives ──────────────────────────────────────────────────── */}
      <section
        id="objectives"
        aria-labelledby="objectives-title"
        className="overflow-hidden border-t border-border py-24 lg:py-32"
      >
        <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div className="relative mx-auto w-full max-w-md">
            <ResponsiveImage
              picture={projectPhotos.objectives}
              alt={p.photoAlt.objectives}
              sizes="(min-width: 1024px) 28rem, 90vw"
              pictureClassName="block aspect-[4/5] overflow-hidden rounded-arch"
            />
            <TreeRings className="absolute -start-16 -bottom-16 -z-10 size-48 text-border" />
          </div>

          <div className="grid gap-10">
            <SectionIntro
              id="objectives-title"
              eyebrow={t.eyebrows.objectives}
              title={p.objectives.title}
            />
            <ol className="grid gap-0">
              {p.objectives.items.map((item, index) => (
                <li
                  key={item}
                  className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-border py-5 first:border-t"
                >
                  <OrnamentalNumber
                    value={index + 1}
                    className="text-title font-bold text-primary tabular-nums"
                  />
                  <p className="text-start text-lead">{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ── Methodology ─────────────────────────────────────────────────── */}
      <section
        id="methodology"
        aria-labelledby="methodology-title"
        className="bg-muted bg-dots py-24 lg:py-32"
      >
        <Container className="grid items-start gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="grid gap-10">
            <SectionIntro
              id="methodology-title"
              eyebrow={t.eyebrows.methodology}
              title={p.methodology.title}
            />
            <ol className="grid gap-4 sm:grid-cols-2">
              {p.methodology.items.map((item, index) => {
                const isLast = index === p.methodology.items.length - 1
                return (
                  <li
                    key={item.title}
                    className={cn(
                      'grid content-start gap-3 rounded-2xl border border-border bg-surface p-6',
                      // The IPCC basis is the method's anchor: give it the full row.
                      isLast && 'border-primary/40 sm:col-span-2',
                    )}
                  >
                    <div className="flex items-baseline gap-3">
                      <OrnamentalNumber
                        value={index + 1}
                        className="text-label font-bold text-primary tabular-nums"
                      />
                      <h3 className="text-title font-bold">{item.title}</h3>
                    </div>
                    <p className="text-muted-foreground">{item.body}</p>
                  </li>
                )
              })}
            </ol>
          </div>

          <ResponsiveImage
            picture={projectPhotos.methodology}
            alt={p.photoAlt.methodology}
            sizes="(min-width: 1024px) 40vw, 100vw"
            pictureClassName="block aspect-[3/4] overflow-hidden rounded-e-[10rem] lg:sticky lg:top-28"
          />
        </Container>
      </section>

      {/* ── Phases ──────────────────────────────────────────────────────── */}
      <section id="phases" aria-labelledby="phases-title" className="py-24 lg:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div className="grid content-start gap-5 lg:sticky lg:top-28 lg:self-start">
            <SectionIntro id="phases-title" eyebrow={t.eyebrows.phases} title={p.phases.title}>
              <Text variant="lead" tone="muted">
                {p.phases.subtitle}
              </Text>
            </SectionIntro>
          </div>

          <ol className="grid">
            {p.phases.items.map((item, index) => {
              const isLast = index === p.phases.items.length - 1
              return (
                <li key={item.title} className="relative grid grid-cols-[3rem_1fr] gap-6 pb-12">
                  {!isLast && (
                    <span
                      aria-hidden
                      className="absolute start-6 top-14 bottom-2 w-px -translate-x-1/2 bg-border-strong/40 rtl:translate-x-1/2"
                    />
                  )}
                  <span
                    aria-hidden
                    className="flex size-12 items-center justify-center rounded-full bg-primary text-label font-bold text-primary-foreground tabular-nums"
                  >
                    {index + 1}
                  </span>
                  <div className="grid content-start gap-3 pt-2">
                    <h3 className="text-title font-bold">{item.title}</h3>
                    <p className="text-muted-foreground">{item.body}</p>
                    {index === BRIEF_PHASE_INDEX && (
                      <Button asChild variant="link" className="justify-self-start">
                        <Link to={to('/activities/policy-brief')}>
                          {t.phaseBriefLink}
                          {forward}
                        </Link>
                      </Button>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </Container>
      </section>

      {/* ── Closing ceremony ────────────────────────────────────────────── */}
      <section
        id="ceremony"
        aria-labelledby="ceremony-title"
        className="relative isolate overflow-hidden bg-inverse py-24 text-inverse-foreground lg:py-32"
      >
        <TreeRings className="absolute -end-32 -top-32 -z-10 size-[30rem] text-inverse-foreground/10" />
        <Container className="grid gap-14">
          <div className="grid gap-5">
            <p className="text-label text-inverse-muted-foreground">{t.eyebrows.ceremony}</p>
            <h2 id="ceremony-title" className="max-w-3xl text-heading">
              {p.ceremony.title}
            </h2>
            <p className="text-lead text-inverse-muted-foreground">{p.ceremony.intro}</p>
          </div>

          <ol className="grid gap-6 md:grid-cols-2">
            {p.ceremony.items.map((item, index) => (
              <li
                key={item.title}
                className="grid content-start gap-4 rounded-3xl border border-inverse-foreground/20 p-8 lg:p-10"
              >
                <OrnamentalNumber
                  value={index + 1}
                  className="text-heading leading-none font-bold text-accent"
                />
                <h3 className="text-title font-bold">{item.title}</h3>
                <p className="text-inverse-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ── Implementer + partners ──────────────────────────────────────── */}
      <section id="partners" aria-labelledby="implementer-title" className="py-24 lg:py-32">
        <Container className="grid gap-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
            <div className="grid content-start justify-items-start gap-6">
              <SectionIntro
                id="implementer-title"
                eyebrow={t.eyebrows.implementer}
                title={p.implementer.title}
              />
              <Text variant="lead" tone="muted">
                {p.implementer.body}
              </Text>
              <Button asChild variant="link">
                <Link to={to('/about')}>
                  {t.aboutLink}
                  {forward}
                </Link>
              </Button>
            </div>

            <div className="grid content-start gap-5">
              <h3 className="text-title font-bold">{p.implementer.approachTitle}</h3>
              <ol className="grid gap-3">
                {p.implementer.approach.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-5 rounded-2xl border border-border bg-surface p-5"
                  >
                    <OrnamentalNumber
                      value={index + 1}
                      className="text-title font-bold text-accent tabular-nums"
                    />
                    <span className="text-lead">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="grid gap-8 border-t border-border pt-12">
            <h2 className="text-title font-bold">{t.partnersTitle}</h2>
            <PartnerLogos />
          </div>
        </Container>
      </section>

      <PolicyBriefBanner />
    </>
  )
}
