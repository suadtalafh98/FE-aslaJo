import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  ClipboardList,
  Ear,
  FileText,
  Handshake,
  Layers,
  Lightbulb,
  Link2,
  MapPin,
  Microscope,
  Quote,
  SearchCheck,
  Sprout,
  Thermometer,
  TriangleAlert,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'
import { useState } from 'react'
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
  Container,
  Eyebrow,
  OrnamentalNumber,
  ResponsiveImage,
  Stat,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
  TreeRings,
} from '@/shared/ui'

const path = '/activities/adaptlab-youth'

interface Card {
  title: string
  body: string
}

interface PageCopy {
  meta: { title: string; description: string }
  back: string
  hero: {
    eyebrow: string
    lead: string
    explore: string
    howWeWork: string
    badge: string
    chip: string
    note: string
    continue: string
  }
  why: { eyebrow: string; title: string; aside: string }
  about: {
    eyebrow: string
    title: string
    lead: string
    quote: string
    cards: Card[]
    link: string
  }
  objectives: { eyebrow: string; subtitle: string; caption: string }
  methodology: { eyebrow: string; title: string; aside: string; promise: string }
  phases: {
    eyebrow: string
    title: string
    subtitle: string
    phase: string
    /** Short label for each phase's tab, in order. */
    labels: string[]
    outputsLabel: string
    /** What each phase produced, in order. */
    outputs: string[]
    previous: string
    next: string
  }
  brief: {
    eyebrow: string
    title: string
    body: string
    read: string
    methodology: string
  }
  facts: {
    eyebrow: string
    title: string
    youth: string
    farmers: string
    areas: string
    recommendations: string
    source: string
  }
  partners: { eyebrow: string; title: string }
}

const content = {
  ar: {
    meta: {
      title: 'مشروع AdaptLab Youth: الشباب في العمل المناخي',
      description:
        'مشروع تنفذه أرض السنديان بدعم من مؤسسة آنا ليند: رصد ممارسات التكيف الزراعي في الأردن، واستكشاف مخاطر سوء التكيف، وتحويل التجارب المحلية إلى توصيات سياساتية.',
    },
    back: 'العودة إلى الأنشطة',
    hero: {
      eyebrow: 'معرفة محلية • أثر مناخي',
      lead: 'نحوّل ممارسات التكيّف الزراعي وتجارب المجتمعات المحلية إلى أدلة تدعم سياسات مناخية أكثر عدلاً واستجابة للناس والمكان.',
      explore: 'اكتشف المشروع',
      howWeWork: 'كيف نعمل؟',
      badge: 'التكيّف يبدأ من هنا',
      chip: 'معرفة مبنية على الميدان',
      note: 'لا تبدأ الحلول المناخية من الصفر',
      continue: 'تابع القصة',
    },
    why: {
      eyebrow: 'نقطة البداية',
      title: 'لماذا هذا المشروع؟',
      aside: 'لأن الاستجابة للمناخ لا تكتمل دون الإصغاء إلى من يعيشون تحوّلاته كل يوم.',
    },
    about: {
      eyebrow: 'عن المشروع',
      title: 'معرفة محلية. أثر يتجاوز المكان.',
      lead: 'يعمل AdaptLab Youth عند نقطة التقاء الشباب والمزارعين والمعرفة العلمية والسياسات العامة: نبحث بعمق في ما يحدث على الأرض، ونبني الجسور التي تجعل هذه المعرفة مؤثرة في القرار.',
      quote: 'لا تبدأ الحلول المناخية من الصفر، بل من معرفة المجتمعات بأرضها.',
      cards: [
        { title: 'معرفة مبنية على الميدان', body: 'نستمع أولاً، ثم نحلّل ونوثّق.' },
        { title: 'مشاركة شبابية هادفة', body: 'الشباب باحثون وشركاء في صناعة الأثر.' },
        { title: 'سياسات مبنية على الأدلة', body: 'من نتائج قابلة للفهم إلى حوار قابل للتنفيذ.' },
      ],
      link: 'تعرّف على أرض السنديان',
    },
    objectives: {
      eyebrow: 'ما الذي نسعى إليه؟',
      subtitle: 'مسار واضح يربط فهم الواقع ببناء القدرات وتحسين السياسات.',
      caption: 'نحوّل الأسئلة الميدانية إلى معرفة قابلة للمشاركة.',
    },
    methodology: {
      eyebrow: 'كيف نعمل؟',
      title: 'منهجية تجمع الدقة بالقرب من الناس',
      aside: 'خمسة مداخل متكاملة تمنحنا صورة أوسع: أرقام تُقاس، وقصص تُسمع، ومعرفة تُراجَع مع أصحابها.',
      promise: 'كل دليل نجمعه يعود إلى المجتمع بصيغة مفهومة وقابلة للاستخدام.',
    },
    phases: {
      eyebrow: 'من الفكرة إلى الأثر',
      title: 'مراحل تنفيذ المشروع',
      subtitle: 'اختر أي مرحلة لاستكشاف ما الذي حدث فيها وما أضافته إلى الرحلة.',
      phase: 'المرحلة',
      labels: [
        'التعلّم والتمكين',
        'الأدوات والبيانات',
        'الميدان والمجتمع',
        'التحليل والتوصيات',
        'المعرفة الرقمية',
        'الحوار والأثر',
      ],
      outputsLabel: 'مخرجات المرحلة',
      outputs: [
        'فريق بحث شبابي مؤهل وأدوار عمل واضحة.',
        'استبيانات وأدوات جمع بيانات جاهزة للعمل الميداني.',
        'بيانات ميدانية وشهادات مباشرة من المزارعين.',
        'موجز سياسات بتوصيات قائمة على الأدلة.',
        'منصة رقمية لتوثيق الأضرار والمخاطر المناخية.',
        'نتائج وتوصيات مشتركة مع صنّاع القرار والمجتمع المحلي.',
      ],
      previous: 'المرحلة السابقة',
      next: 'المرحلة التالية',
    },
    brief: {
      eyebrow: 'موجز السياسات',
      title: 'من التكيّف إلى تجنّب سوء التكيّف',
      body: 'قراءة مبسّطة لما تقوله التجارب المحلية لصنّاع السياسات، لتكون الاستجابة المناخية أكثر إنصافاً وفعالية.',
      read: 'اقرأ الموجز',
      methodology: 'استكشف المنهجية',
    },
    facts: {
      eyebrow: 'الأثر بالأرقام',
      title: 'مسار يتسع بمشاركة الجميع',
      youth: 'شباب وشابات مدرَّبون',
      farmers: 'استجابة من المزارعين',
      areas: 'مناطق ميدانية',
      recommendations: 'توصيات سياساتية',
      source: 'المصدر: عرض الحفل الختامي وموجز السياسات.',
    },
    partners: { eyebrow: 'الشركاء والداعمون', title: 'نعمل معًا من أجل أثر أبعد' },
  },
  en: {
    meta: {
      title: 'AdaptLab Youth: Youth in Climate Action',
      description:
        'A project by Ard Al-Sindyan, supported by the Anna Lindh Foundation: documenting agricultural adaptation in Jordan, exploring maladaptation risks, and turning local experience into policy recommendations.',
    },
    back: 'Back to activities',
    hero: {
      eyebrow: 'Local knowledge • Climate impact',
      lead: 'We turn agricultural adaptation practices and local communities’ experience into evidence for climate policy that is fairer and more responsive to people and place.',
      explore: 'Explore the project',
      howWeWork: 'How we work',
      badge: 'Adaptation starts here',
      chip: 'Knowledge built in the field',
      note: 'Climate solutions don’t start from zero',
      continue: 'Continue the story',
    },
    why: {
      eyebrow: 'Where it began',
      title: 'Why this project?',
      aside:
        'Because a climate response is never complete without listening to the people who live its changes every day.',
    },
    about: {
      eyebrow: 'About the project',
      title: 'Local knowledge. Impact beyond the place.',
      lead: 'AdaptLab Youth works where young people, farmers, scientific knowledge and public policy meet: we look closely at what happens on the ground, and build the bridges that let this knowledge shape decisions.',
      quote:
        'Climate solutions don’t start from zero: they start from communities’ knowledge of their land.',
      cards: [
        {
          title: 'Knowledge built in the field',
          body: 'We listen first, then analyse and document.',
        },
        {
          title: 'Meaningful youth participation',
          body: 'Young people as researchers and partners in impact.',
        },
        {
          title: 'Evidence-based policy',
          body: 'From understandable findings to actionable dialogue.',
        },
      ],
      link: 'About Ard Al-Sindyan',
    },
    objectives: {
      eyebrow: 'What we set out to do',
      subtitle: 'A clear path linking an understanding of reality to skills and better policy.',
      caption: 'We turn questions from the field into knowledge worth sharing.',
    },
    methodology: {
      eyebrow: 'How we work',
      title: 'A method that pairs rigour with closeness to people',
      aside:
        'Five complementary approaches give us a wider picture: numbers that are measured, stories that are heard, and knowledge reviewed with the people it belongs to.',
      promise:
        'Every piece of evidence we gather goes back to the community in a clear, usable form.',
    },
    phases: {
      eyebrow: 'From idea to impact',
      title: 'Project phases',
      subtitle: 'Pick any phase to see what happened in it and what it added to the journey.',
      phase: 'Phase',
      labels: [
        'Learning & empowerment',
        'Tools & data',
        'Field & community',
        'Analysis & recommendations',
        'Digital knowledge',
        'Dialogue & impact',
      ],
      outputsLabel: 'Phase outputs',
      outputs: [
        'A qualified youth research team with clear roles.',
        'Farmer surveys and data-collection tools ready for the field.',
        'Field data and first-hand accounts from farmers.',
        'A policy brief with evidence-based recommendations.',
        'A digital platform for documenting climate damage and risks.',
        'Findings and recommendations shared with decision-makers and the community.',
      ],
      previous: 'Previous phase',
      next: 'Next phase',
    },
    brief: {
      eyebrow: 'Policy brief',
      title: 'From Adaptation to Avoiding Maladaptation',
      body: 'A plain-language reading of what local experience tells policy-makers, for a climate response that is fairer and more effective.',
      read: 'Read the brief',
      methodology: 'Explore the methodology',
    },
    facts: {
      eyebrow: 'Impact in numbers',
      title: 'A path that grows with everyone’s participation',
      youth: 'young women and men trained',
      farmers: 'responses from farmers',
      areas: 'field areas',
      recommendations: 'policy recommendations',
      source: 'Source: the closing-ceremony presentation and the policy brief.',
    },
    partners: { eyebrow: 'Partners and supporters', title: 'Working together for wider impact' },
  },
} satisfies Localized<PageCopy>

/** Figures stated in the presentation (youth trained) and the policy brief (the rest). */
const facts = [
  { key: 'youth', value: 10 },
  { key: 'farmers', value: briefStats.respondents },
  { key: 'areas', value: 4 },
  { key: 'recommendations', value: 8 },
] as const

/** The figures count up one after another, in reading order. */
const STAT_STAGGER_MS = 150

/** One icon per item, in the order of the project copy. */
const whyIcons: LucideIcon[] = [Thermometer, SearchCheck, TriangleAlert, Link2]
const aboutIcons: LucideIcon[] = [Ear, UsersRound, FileText]
const methodIcons: LucideIcon[] = [Layers, ClipboardList, MapPin, Handshake, Microscope]

const pad = (n: number) => String(n).padStart(2, '0')

/** Round icon badge used on the cards. */
function IconBadge({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('flex size-10 shrink-0 items-center justify-center rounded-full', className)}
    >
      <Icon className="size-5" strokeWidth={1.75} />
    </span>
  )
}

export function AdaptLabYouthPage() {
  const t = useCopy(content)
  const p = useCopy(projectContent)
  const { locale, dir, to } = useLocale()
  const [phase, setPhase] = useState(0)
  usePageMeta({ ...t.meta, path, image: projectSocialImage })

  const phaseCount = p.phases.items.length
  const forward = <ArrowLeft aria-hidden data-directional />
  const back = <ArrowRight aria-hidden data-directional />

  // Underline the tagline's last word with a lime stroke, as in the design.
  const taglineWords = p.tagline.split(' ')
  const lastWord = taglineWords.pop()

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

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-muted">
        <TreeRings className="absolute -start-32 -top-32 -z-10 size-[30rem] text-border" />
        <Container className="grid items-center gap-16 pt-14 pb-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:pt-20">
          <div className="grid justify-items-start gap-7">
            <Link
              to={to('/activities')}
              className="flex w-fit items-center gap-2 text-label text-muted-foreground hover:text-foreground [&_svg]:size-4 [&_svg[data-directional]]:ltr:-scale-x-100"
            >
              {back}
              {t.back}
            </Link>
            <Eyebrow tone="spark">{t.hero.eyebrow}</Eyebrow>
            <h1 id="page-title" className="text-display leading-[1.05] text-emphasis">
              <span className="sr-only">{p.name}: </span>
              {taglineWords.join(' ')}{' '}
              <span className="relative inline-block whitespace-nowrap">
                <span
                  aria-hidden
                  className="absolute inset-x-[-0.1em] bottom-[0.08em] -z-10 h-[0.32em] -rotate-1 rounded-full bg-highlight"
                />
                {lastWord}
              </span>
            </h1>
            <Text variant="lead" tone="muted" className="max-w-xl">
              {t.hero.lead}
            </Text>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#about">
                  {t.hero.explore}
                  {forward}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#methodology">
                  {t.hero.howWeWork}
                  <ArrowDown aria-hidden />
                </a>
              </Button>
            </div>
            <div className="flex items-center gap-3 text-caption text-muted-foreground">
              <span aria-hidden className="flex -space-x-2 rtl:space-x-reverse">
                {[Sprout, UsersRound, Lightbulb].map((Icon, i) => (
                  <span
                    key={i}
                    className="flex size-8 items-center justify-center rounded-full border-2 border-muted bg-surface text-primary"
                  >
                    <Icon className="size-4" strokeWidth={1.75} />
                  </span>
                ))}
              </span>
              {t.hero.note}
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-md">
            <ResponsiveImage
              picture={projectPhotos.hero}
              alt={p.photoAlt.hero}
              sizes="(min-width: 1024px) 28rem, 90vw"
              priority
              pictureClassName="block aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-3xl shadow-lg"
            />
            <span className="absolute -start-4 top-8 flex size-28 flex-col items-center justify-center gap-1 rounded-full bg-highlight p-3 text-center text-caption font-bold text-highlight-foreground shadow-md sm:-start-10">
              <Sprout aria-hidden className="size-5" strokeWidth={1.75} />
              {t.hero.badge}
            </span>
            <figcaption className="absolute -end-3 bottom-10 flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 text-label font-bold text-foreground shadow-md sm:-end-10">
              <IconBadge icon={MapPin} className="size-9 bg-spark text-white" />
              {t.hero.chip}
            </figcaption>
          </figure>
        </Container>

        <Container className="pb-10">
          <a
            href="#why"
            className="flex w-fit items-center gap-3 text-caption text-muted-foreground hover:text-foreground"
          >
            <span className="flex size-9 items-center justify-center rounded-full border border-border-strong/40">
              <ArrowDown aria-hidden className="size-4 motion-safe:animate-bounce" />
            </span>
            {t.hero.continue}
          </a>
        </Container>
      </section>

      {/* ── Why ─────────────────────────────────────────────────────────── */}
      <section id="why" aria-labelledby="why-title" className="bg-surface py-24 lg:py-32">
        <Container className="grid gap-10">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div className="grid gap-5">
              <Eyebrow tone="spark">{t.why.eyebrow}</Eyebrow>
              <Text id="why-title" variant="heading" tone="emphasis" as="h2" className="max-w-md">
                {t.why.title}
              </Text>
            </div>
            <p className="max-w-sm text-muted-foreground">{t.why.aside}</p>
          </div>

          <blockquote className="flex items-start gap-5 rounded-3xl bg-inverse p-8 text-inverse-foreground sm:p-10 lg:p-12">
            <IconBadge icon={Quote} className="size-12 bg-highlight text-highlight-foreground" />
            <p className="max-w-4xl text-title leading-relaxed font-bold">{p.why.conclusion}</p>
          </blockquote>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.why.items.map((item, index) => {
              const Icon = whyIcons[index] ?? Sprout
              return (
                <li
                  key={item.title}
                  className="grid content-start gap-4 rounded-3xl border border-border bg-muted p-6"
                >
                  <div className="flex items-center justify-between">
                    <IconBadge icon={Icon} className="bg-surface text-primary" />
                    <OrnamentalNumber
                      value={index + 1}
                      className="text-label font-bold text-spark tabular-nums"
                    />
                  </div>
                  <h3 className="text-body font-bold">{item.title}</h3>
                  <p className="text-caption text-muted-foreground">{item.body}</p>
                </li>
              )
            })}
          </ol>
        </Container>
      </section>

      {/* ── About ───────────────────────────────────────────────────────── */}
      <section id="about" aria-labelledby="about-title" className="py-24 lg:py-32">
        <Container className="grid gap-14">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
            <div className="grid content-start gap-5">
              <Eyebrow tone="spark">{t.about.eyebrow}</Eyebrow>
              <Text id="about-title" variant="heading" tone="emphasis" as="h2">
                {t.about.title}
              </Text>
            </div>
            <div className="grid content-start justify-items-start gap-4 text-muted-foreground">
              <p>{t.about.lead}</p>
              <p>{p.implementer.body}</p>
              <Button asChild variant="link">
                <Link to={to('/about')}>
                  {t.about.link}
                  {forward}
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid overflow-hidden rounded-3xl border border-border lg:grid-cols-[1.2fr_repeat(3,1fr)]">
            <blockquote className="relative isolate grid content-between gap-10 overflow-hidden bg-inverse p-8 text-inverse-foreground lg:p-10">
              <TreeRings className="absolute -end-20 -bottom-20 -z-10 size-64 text-inverse-foreground/10" />
              <Sprout aria-hidden className="size-7 text-highlight" strokeWidth={1.75} />
              <p className="text-title leading-relaxed font-bold">{t.about.quote}</p>
            </blockquote>
            {t.about.cards.map((card, index) => {
              const Icon = aboutIcons[index] ?? Sprout
              return (
                <div
                  key={card.title}
                  className="grid content-start gap-4 border-t border-border bg-secondary/40 p-8 lg:border-s lg:border-t-0"
                >
                  <div className="flex items-center justify-between">
                    <Icon aria-hidden className="size-5 text-primary" strokeWidth={1.75} />
                    <OrnamentalNumber
                      value={index + 1}
                      className="text-label font-bold text-spark tabular-nums"
                    />
                  </div>
                  <h3 className="text-body font-bold">{card.title}</h3>
                  <p className="text-caption text-muted-foreground">{card.body}</p>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* ── Objectives ──────────────────────────────────────────────────── */}
      <section
        id="objectives"
        aria-labelledby="objectives-title"
        className="bg-secondary/50 py-24 lg:py-32"
      >
        <Container className="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div className="grid gap-8">
            <div className="grid gap-5">
              <Eyebrow tone="spark">{t.objectives.eyebrow}</Eyebrow>
              <Text id="objectives-title" variant="heading" tone="emphasis" as="h2">
                {p.objectives.title}
              </Text>
              <p className="text-muted-foreground">{t.objectives.subtitle}</p>
            </div>
            <ol className="grid">
              {p.objectives.items.map((item, index) => (
                <li
                  key={item}
                  className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 border-b border-border-strong/25 py-4"
                >
                  <OrnamentalNumber
                    value={index + 1}
                    className="text-label font-bold text-spark tabular-nums"
                  />
                  <p className="text-start">{item}</p>
                </li>
              ))}
            </ol>
          </div>

          <figure className="relative mx-auto w-full max-w-md pb-12">
            <ResponsiveImage
              picture={projectPhotos.objectives}
              alt={p.photoAlt.objectives}
              sizes="(min-width: 1024px) 28rem, 90vw"
              pictureClassName="block aspect-[4/5] overflow-hidden rounded-3xl shadow-lg"
            />
            <figcaption className="absolute end-4 bottom-0 grid max-w-64 gap-2 rounded-2xl bg-highlight p-5 text-label font-bold text-highlight-foreground shadow-md sm:-end-6">
              <Quote aria-hidden className="size-5" strokeWidth={1.75} />
              {t.objectives.caption}
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* ── Methodology ─────────────────────────────────────────────────── */}
      <section
        id="methodology"
        aria-labelledby="methodology-title"
        className="bg-inverse py-24 text-inverse-foreground lg:py-32"
      >
        <Container className="grid gap-12">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div className="grid gap-5">
              <Eyebrow tone="highlight">{t.methodology.eyebrow}</Eyebrow>
              <h2 id="methodology-title" className="max-w-2xl text-heading">
                {t.methodology.title}
              </h2>
            </div>
            <p className="max-w-sm text-inverse-muted-foreground">{t.methodology.aside}</p>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {p.methodology.items.map((item, index) => {
              const Icon = methodIcons[index] ?? Sprout
              return (
                <li
                  key={item.title}
                  className="grid content-start gap-4 rounded-3xl border border-inverse-foreground/15 bg-inverse-foreground/5 p-6"
                >
                  <div className="flex items-center justify-between">
                    <IconBadge icon={Icon} className="bg-inverse-foreground/10 text-highlight" />
                    <OrnamentalNumber
                      value={index + 1}
                      className="text-label font-bold text-inverse-muted-foreground tabular-nums"
                    />
                  </div>
                  <h3 className="text-body font-bold">{item.title}</h3>
                  <p className="text-caption text-inverse-muted-foreground">{item.body}</p>
                </li>
              )
            })}
          </ol>

          <p className="flex items-center gap-4 rounded-full border border-inverse-foreground/15 px-5 py-4">
            <CircleCheck
              aria-hidden
              className="size-6 shrink-0 text-highlight"
              strokeWidth={1.75}
            />
            {t.methodology.promise}
          </p>
        </Container>
      </section>

      {/* ── Phases: step through one at a time ────────────────────────── */}
      <section id="phases" aria-labelledby="phases-title" className="py-24 lg:py-32">
        <Container className="grid grid-cols-1 gap-10">
          <div className="grid gap-5">
            <Eyebrow tone="spark">{t.phases.eyebrow}</Eyebrow>
            <Text id="phases-title" variant="heading" tone="emphasis" as="h2">
              {t.phases.title}
            </Text>
            <p className="text-muted-foreground">{t.phases.subtitle}</p>
          </div>

          <Tabs
            value={String(phase)}
            onValueChange={(value) => setPhase(Number(value))}
            dir={dir}
            className="grid grid-cols-1 gap-6"
          >
            <TabsList
              aria-label={t.phases.title}
              className="grid grid-cols-2 gap-3 overflow-visible shadow-none sm:grid-cols-3 lg:grid-cols-6"
            >
              {p.phases.items.map((item, index) => (
                <TabsTrigger
                  key={item.title}
                  value={String(index)}
                  className="grid min-h-0 content-start justify-items-start gap-1 rounded-2xl border border-border bg-surface px-4 py-3 text-start whitespace-normal text-foreground hover:border-primary/50 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <OrnamentalNumber
                    value={index + 1}
                    className="text-caption tabular-nums opacity-70"
                  />
                  <span className="text-label font-bold">
                    {t.phases.labels[index] ?? item.title}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>

            {p.phases.items.map((item, index) => (
              <TabsContent
                key={item.title}
                value={String(index)}
                className="grid overflow-hidden rounded-3xl border border-border bg-surface lg:grid-cols-[1fr_2fr]"
              >
                <div className="relative isolate grid content-between gap-10 overflow-hidden bg-highlight p-8 text-highlight-foreground lg:p-10">
                  <Lightbulb
                    aria-hidden
                    strokeWidth={1}
                    className="absolute -end-6 bottom-6 -z-10 size-40 opacity-15"
                  />
                  <p className="text-caption font-bold">
                    {t.phases.phase} {pad(index + 1)}
                  </p>
                  <div className="grid gap-2">
                    <OrnamentalNumber
                      value={index + 1}
                      className="text-display leading-none font-bold tabular-nums"
                    />
                    <p className="text-label font-bold">{t.phases.labels[index]}</p>
                  </div>
                </div>

                <div className="grid content-start gap-6 p-8 lg:p-10">
                  <h3 className="text-title font-bold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.body}</p>
                  <div className="flex items-start gap-4 rounded-2xl bg-muted p-5">
                    <CircleCheck
                      aria-hidden
                      className="size-6 shrink-0 text-primary"
                      strokeWidth={1.75}
                    />
                    <div className="grid gap-1">
                      <p className="text-caption font-bold text-spark">{t.phases.outputsLabel}</p>
                      <p className="font-bold">{t.phases.outputs[index]}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={phase === 0}
                      onClick={() => setPhase(phase - 1)}
                    >
                      {back}
                      {t.phases.previous}
                    </Button>
                    <span
                      aria-hidden
                      dir="ltr"
                      className="text-caption text-muted-foreground tabular-nums"
                    >
                      {pad(phase + 1)} / {pad(phaseCount)}
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      disabled={phase === phaseCount - 1}
                      onClick={() => setPhase(phase + 1)}
                    >
                      {t.phases.next}
                      {forward}
                    </Button>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Container>
      </section>

      {/* ── Policy brief ────────────────────────────────────────────────── */}
      <section aria-labelledby="brief-title" className="pb-24 lg:pb-32">
        <Container>
          <div className="relative isolate grid items-center gap-10 overflow-hidden rounded-[2rem] bg-highlight p-8 text-highlight-foreground sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:p-16">
            <div className="grid justify-items-start gap-5">
              <Eyebrow className="text-highlight-foreground">{t.brief.eyebrow}</Eyebrow>
              <h2 id="brief-title" className="text-heading font-bold">
                {t.brief.title}
              </h2>
              <p className="max-w-xl">{t.brief.body}</p>
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <Link to={to('/activities/policy-brief')}>
                    {t.brief.read}
                    {forward}
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <a href="#methodology">{t.brief.methodology}</a>
                </Button>
              </div>
            </div>
            <div
              aria-hidden
              className="relative mx-auto hidden size-64 items-center justify-center lg:flex"
            >
              <TreeRings className="absolute inset-0 size-full text-highlight-foreground/25" />
              <span className="flex size-24 items-center justify-center rounded-full bg-surface text-primary shadow-md">
                <FileText className="size-10" strokeWidth={1.5} />
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Key figures ─────────────────────────────────────────────────── */}
      <section
        aria-labelledby="facts-title"
        className="border-y border-border bg-surface py-20 lg:py-24"
      >
        <Container className="grid gap-12">
          <div className="grid gap-5">
            <Eyebrow tone="spark">{t.facts.eyebrow}</Eyebrow>
            <Text id="facts-title" variant="title" tone="emphasis" as="h2" className="font-bold">
              {t.facts.title}
            </Text>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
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
        </Container>
      </section>

      {/* ── Partners ────────────────────────────────────────────────────── */}
      <section id="partners" aria-labelledby="partners-title" className="py-24 lg:py-32">
        <Container className="grid gap-12">
          <div className="grid justify-items-center gap-5 text-center">
            <Eyebrow tone="spark">{t.partners.eyebrow}</Eyebrow>
            <Text id="partners-title" variant="heading" tone="emphasis" as="h2">
              {t.partners.title}
            </Text>
          </div>
          <PartnerLogos />
        </Container>
      </section>
    </>
  )
}
