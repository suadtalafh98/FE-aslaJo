import { ArrowLeft, ChevronDown } from 'lucide-react'
import { Link } from 'react-router'

import { FieldGallery, fieldPhoto } from '@/features/activities'
import { socialImage } from '@/shared/assets'
import { env } from '@/shared/config/env'
import { site } from '@/shared/config/site'
import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { JsonLd, usePageMeta } from '@/shared/seo'
import {
  BranchLine,
  Button,
  Container,
  LeafOutline,
  OrnamentalNumber,
  ResponsiveImage,
  Text,
  TreeRings,
} from '@/shared/ui'

import { PolicyBriefBanner } from './components/policy-brief-banner'
import { SectionIntro } from './components/section-intro'
import { VisionMission } from './components/vision-mission'

interface HomeCopy {
  meta: { title: string; description: string }
  hero: {
    motto: string
    titleLines: string[]
    lead: string
    primary: string
    secondary: string
    scroll: string
    imageAlt: string
  }
  roots: { eyebrow: string; title: string; body: string; cta: string; imageAlt: string }
  branches: {
    eyebrow: string
    title: string
    items: { title: string; body: string }[]
  }
  leaves: { eyebrow: string; title: string; intro: string; cta: string }
  fruits: {
    eyebrow: string
    title: string
    body: string
    cta: string
    motto: string
    imageAlt: string
  }
  closing: { title: string; cta: string; imageAlt: string }
}

const content = {
  ar: {
    meta: {
      title: 'الرئيسية',
      description:
        'في أرض السنديان، نؤمن أن حماية البيئة تبدأ بالوعي، وتنمو بالمعرفة، وتتحقق بالعمل المشترك.',
    },
    hero: {
      motto: 'متجذّرون في الطبيعة، ننمو من أجل المستقبل.',
      titleLines: ['الأرض أمانة...', 'وحمايتها مسؤوليتنا.'],
      lead: 'في أرض السنديان، نؤمن أن حماية البيئة تبدأ بالوعي، وتنمو بالمعرفة، وتتحقق بالعمل المشترك.',
      primary: 'اكتشف عالم أرض السنديان',
      secondary: 'تعرّف على أنشطتنا',
      scroll: 'مرّر للأسفل',
      imageAlt: 'جلسة حوارية مجتمعية نظمتها أرض السنديان في العقبة',
    },
    roots: {
      eyebrow: 'الجذور',
      title: 'كل تغيير يبدأ من جذور صغيرة.',
      body: 'أرض السنديان للتنمية البيئية جمعية شبابية بيئية بقيادة نسائية، مقرها محافظة إربد، تعمل على تمكين النساء والشباب والفئات الأكثر هشاشة في الأردن من التكيف مع التغيرات المناخية، والمشاركة في متابعة السياسات الوطنية وصنع القرارات المناخية.',
      cta: 'تعرّف علينا',
      imageAlt: 'متطوعة من أرض السنديان تحاور سيدات من المجتمع المحلي في وادي الأردن الأوسط',
    },
    branches: {
      eyebrow: 'الأغصان',
      title: 'جذور عملنا',
      items: [
        { title: 'حماية البيئة', body: 'المساهمة في حماية البيئة الأردنية والموارد الطبيعية.' },
        {
          title: 'التوعية البيئية',
          body: 'نشر المعرفة العلمية وتعزيز الوعي البيئي من خلال المحاضرات والندوات وورش العمل.',
        },
        {
          title: 'التنوع الحيوي',
          body: 'تشجيع استكشاف الطبيعة والتعرف على التنوع الحيوي وأهمية المحافظة عليه.',
        },
        {
          title: 'المبادرات المجتمعية',
          body: 'دعم الأنشطة والمبادرات التي تجمع بين المسؤولية البيئية والمشاركة المجتمعية.',
        },
      ],
    },
    leaves: {
      eyebrow: 'الأوراق',
      title: 'من الميدان',
      intro: 'لمحات من أنشطتنا: معرفة تُشارَك، وطبيعة تُستكشف، ومجتمع يعمل معاً.',
      cta: 'استكشف كل الأنشطة',
    },
    fruits: {
      eyebrow: 'الثمار',
      title: 'البيئة مسؤولية تجمعنا.',
      body: 'نؤمن أن التغيير الحقيقي يبدأ عندما تتحول المعرفة إلى سلوك، والوعي إلى مشاركة، والعمل الفردي إلى أثر جماعي.',
      cta: 'كن جزءاً من أرض السنديان',
      motto: 'متجذّرون في الطبيعة، ننمو من أجل المستقبل.',
      imageAlt: 'أبناء المجتمع المحلي يشاركون في جلسة حوارية في العقبة',
    },
    closing: {
      title: 'لنحافظ على الطبيعة... من أجل الغد.',
      cta: 'تواصل معنا',
      imageAlt: 'ميسّرة تتحدث إلى المشاركين أمام لافتة أرض السنديان في العقبة',
    },
  },
  en: {
    meta: {
      title: 'Home',
      description:
        'At Ard Al-Sindyan, we believe environmental protection begins with awareness, grows through knowledge, and becomes reality through collective action.',
    },
    hero: {
      motto: 'Rooted in Nature. Growing for Tomorrow.',
      titleLines: ['The Earth Is Our Responsibility.', 'Protecting It Is Our Mission.'],
      lead: 'At Ard Al-Sindyan, we believe environmental protection begins with awareness, grows through knowledge, and becomes reality through collective action.',
      primary: 'Explore Ard Al-Sindyan',
      secondary: 'Discover Our Activities',
      scroll: 'Scroll',
      imageAlt: 'A community dialogue session run by Ard Al-Sindyan in Aqaba',
    },
    roots: {
      eyebrow: 'Roots',
      title: 'Every Change Begins with Small Roots.',
      body: 'Ard Al-Sindyan for Environmental Development is a women-led youth environmental association based in Irbid Governorate, empowering women, youth, and the most vulnerable groups in Jordan to adapt to climate change and to take part in monitoring national policies and shaping climate decisions.',
      cta: 'Get to know us',
      imageAlt: 'An Ard Al-Sindyan volunteer talking with local women in the Central Jordan Valley',
    },
    branches: {
      eyebrow: 'Branches',
      title: 'The Roots of Our Work',
      items: [
        {
          title: 'Environmental Protection',
          body: "Contributing to the protection of Jordan's environment and natural resources.",
        },
        {
          title: 'Environmental Awareness',
          body: 'Spreading scientific knowledge and environmental awareness through lectures, seminars and workshops.',
        },
        {
          title: 'Biodiversity',
          body: 'Encouraging nature exploration and understanding biodiversity and why it must be preserved.',
        },
        {
          title: 'Community Initiatives',
          body: 'Supporting activities and initiatives that combine environmental responsibility with community participation.',
        },
      ],
    },
    leaves: {
      eyebrow: 'Leaves',
      title: 'Stories From the Field',
      intro:
        'Glimpses of our work: knowledge shared, nature explored, and a community acting together.',
      cta: 'Explore all activities',
    },
    fruits: {
      eyebrow: 'Fruits',
      title: 'Environmental Protection Brings Us Together.',
      body: 'We believe meaningful change begins when knowledge becomes action, awareness becomes participation, and individual efforts grow into collective impact.',
      cta: 'Be Part of Ard Al-Sindyan',
      motto: 'Rooted in Nature. Growing for Tomorrow.',
      imageAlt: 'Local residents taking part in a dialogue session in Aqaba',
    },
    closing: {
      title: "Let's Protect Nature. For Tomorrow.",
      cta: 'Get in Touch',
      imageAlt:
        'A facilitator addressing participants in front of the Ard Al-Sindyan banner in Aqaba',
    },
  },
} satisfies Localized<HomeCopy>

/** Home page photography, chosen from the field-session photos. */
const photos = {
  hero: fieldPhoto('aqaba', 1),
  roots: fieldPhoto('central-jordan-valley', 1),
  branchWide: fieldPhoto('northern-jordan-valley', 3),
  branchSmall: fieldPhoto('aqaba', 7),
  fruits: fieldPhoto('aqaba', 12),
  closing: fieldPhoto('aqaba', 3),
}

const arrow = <ArrowLeft aria-hidden data-directional />

/** Visual treatment of the four "branches" cards, in order. */
const branchStyles = [
  {
    card: 'bg-deep text-deep-foreground lg:col-span-7',
    number: 'text-accent',
    body: 'text-deep-muted-foreground',
    image: photos.branchWide,
  },
  {
    card: 'bg-secondary text-secondary-foreground lg:col-span-5',
    number: 'text-secondary-foreground/25',
    body: 'text-secondary-foreground/80',
  },
  {
    card: 'border border-border bg-surface text-surface-foreground lg:col-span-5',
    number: 'text-accent',
    body: 'text-muted-foreground',
    image: photos.branchSmall,
  },
  {
    card: 'bg-inverse text-inverse-foreground lg:col-span-7',
    number: 'text-inverse-foreground/30',
    body: 'text-inverse-muted-foreground',
  },
]

export function HomePage() {
  const t = useCopy(content)
  const { locale, to } = useLocale()
  usePageMeta({ ...t.meta, path: '/', image: socialImage })

  return (
    <>
      <JsonLd
        data={{
          '@type': 'NGO',
          name: site.legalName[locale],
          alternateName: site.name[locale],
          url: env.siteUrl,
          logo: `${env.siteUrl}/favicon.svg`,
          description: t.meta.description,
          areaServed: { '@type': 'Country', name: 'Jordan' },
          sameAs: Object.values(site.social),
          email: site.email,
          telephone: site.phone.href.replace('tel:', ''),
          address: {
            '@type': 'PostalAddress',
            streetAddress: site.address.street[locale],
            addressLocality: site.address.locality[locale],
            addressCountry: 'JO',
          },
        }}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-end overflow-hidden bg-deep text-inverse-foreground"
      >
        <ResponsiveImage
          picture={photos.hero}
          alt={t.hero.imageAlt}
          sizes="100vw"
          priority
          pictureClassName="absolute inset-0 -z-20"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-t from-deep/90 via-deep/45 to-deep/20"
        />
        <LeafOutline className="absolute start-[8%] top-[18%] -z-10 hidden h-28 text-inverse-foreground/40 lg:block" />

        <Container className="grid gap-8 pt-24 pb-28 lg:pb-32">
          <p className="text-label text-inverse-muted-foreground">{t.hero.motto}</p>
          <h1 id="hero-title" className="max-w-5xl text-display">
            {t.hero.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="max-w-xl text-lead text-inverse-muted-foreground">{t.hero.lead}</p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="light" size="lg">
                <Link to={to('/about')}>
                  {t.hero.primary}
                  {arrow}
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <Link to={to('/activities')}>
                  {t.hero.secondary}
                  {arrow}
                </Link>
              </Button>
            </div>
          </div>
        </Container>

        <a
          href="#roots"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-caption text-inverse-muted-foreground sm:flex"
        >
          {t.hero.scroll}
          <ChevronDown aria-hidden className="size-4 motion-safe:animate-bounce" />
        </a>
      </section>

      <PolicyBriefBanner />

      {/* ── Roots ────────────────────────────────────────────────────────── */}
      <section id="roots" aria-labelledby="roots-title" className="overflow-hidden py-24 lg:py-36">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="grid justify-items-start gap-8 reveal">
            <SectionIntro id="roots-title" eyebrow={t.roots.eyebrow} title={t.roots.title} />
            <Text variant="lead" tone="muted">
              {t.roots.body}
            </Text>
            <Button asChild variant="link">
              <Link to={to('/about')}>
                {t.roots.cta}
                {arrow}
              </Link>
            </Button>
          </div>
          <div className="relative mx-auto w-full max-w-md reveal">
            <ResponsiveImage
              picture={photos.roots}
              alt={t.roots.imageAlt}
              sizes="(min-width: 1024px) 28rem, 90vw"
              pictureClassName="block aspect-[4/5] overflow-hidden rounded-arch"
            />
            <TreeRings className="absolute -end-16 -bottom-16 -z-10 size-48 text-border" />
          </div>
        </Container>
      </section>

      <VisionMission />

      {/* ── Branches ─────────────────────────────────────────────────────── */}
      <section aria-labelledby="branches-title" className="py-24 lg:py-36">
        <Container className="grid gap-14">
          <div className="grid gap-4">
            <div className="flex items-end justify-between gap-8">
              <SectionIntro
                id="branches-title"
                eyebrow={t.branches.eyebrow}
                title={t.branches.title}
              />
              <LeafOutline className="hidden h-24 text-border-strong/50 sm:block" />
            </div>
            <BranchLine className="text-border-strong/40" />
          </div>

          <ol className="grid gap-6 lg:grid-cols-12">
            {t.branches.items.map((item, index) => {
              const style = branchStyles[index]
              if (!style) return null
              const isPhoto = index === 0
              return (
                <li
                  key={item.title}
                  className={cn(
                    'relative isolate flex min-h-80 overflow-hidden reveal',
                    style.card,
                    index === 2 && 'sm:grid sm:grid-cols-2',
                  )}
                >
                  {isPhoto && style.image && (
                    <>
                      <ResponsiveImage
                        picture={style.image}
                        alt=""
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        pictureClassName="absolute inset-0 -z-20"
                      />
                      <div aria-hidden className="absolute inset-0 -z-10 bg-deep/60" />
                    </>
                  )}
                  <div className="flex w-full flex-col justify-between gap-10 p-8 lg:p-10">
                    <OrnamentalNumber
                      value={index + 1}
                      className={cn('text-display leading-none font-bold', style.number)}
                    />
                    <div className="grid gap-3">
                      <h3 className="text-title font-bold">{item.title}</h3>
                      <p className={cn('max-w-md', style.body)}>{item.body}</p>
                    </div>
                  </div>
                  {index === 2 && style.image && (
                    <ResponsiveImage
                      picture={style.image}
                      alt=""
                      sizes="(min-width: 1024px) 20vw, 50vw"
                      pictureClassName="hidden sm:block"
                    />
                  )}
                </li>
              )
            })}
          </ol>
        </Container>
      </section>

      {/* ── Leaves ───────────────────────────────────────────────────────── */}
      <section aria-labelledby="leaves-title" className="bg-muted bg-dots py-24 lg:py-36">
        <Container className="grid gap-14">
          <div className="grid items-end gap-6 lg:grid-cols-2">
            <SectionIntro id="leaves-title" eyebrow={t.leaves.eyebrow} title={t.leaves.title} />
            <Text variant="lead" tone="muted" className="max-w-md lg:justify-self-end">
              {t.leaves.intro}
            </Text>
          </div>
          <FieldGallery />
          <Button asChild size="lg" className="justify-self-end">
            <Link to={to('/activities')}>
              {t.leaves.cta}
              {arrow}
            </Link>
          </Button>
        </Container>
      </section>

      {/* ── Fruits ───────────────────────────────────────────────────────── */}
      <section aria-labelledby="fruits-title" className="py-24 lg:py-36">
        <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="grid justify-items-start gap-8 reveal">
            <SectionIntro id="fruits-title" eyebrow={t.fruits.eyebrow} title={t.fruits.title} />
            <Text variant="lead" tone="muted">
              {t.fruits.body}
            </Text>
            <Button asChild size="lg">
              <Link to={to('/contact')}>
                {t.fruits.cta}
                {arrow}
              </Link>
            </Button>
          </div>
          <figure className="relative pb-12 reveal">
            <ResponsiveImage
              picture={photos.fruits}
              alt={t.fruits.imageAlt}
              sizes="(min-width: 1024px) 55vw, 100vw"
              pictureClassName="block aspect-[3/2] overflow-hidden rounded-e-[12rem]"
            />
            <figcaption className="absolute start-8 bottom-0 grid max-w-64 gap-3 bg-inverse p-6 text-label text-inverse-foreground">
              <LeafOutline className="h-8 text-accent" />
              {t.fruits.motto}
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* ── Closing ──────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="closing-title"
        className="relative isolate overflow-hidden bg-deep text-inverse-foreground"
      >
        <ResponsiveImage
          picture={photos.closing}
          alt={t.closing.imageAlt}
          sizes="100vw"
          pictureClassName="absolute inset-0 -z-20"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-deep/55" />
        <Container className="grid justify-items-start gap-10 py-32 lg:py-44">
          <h2 id="closing-title" className="max-w-4xl text-display reveal">
            {t.closing.title}
          </h2>
          <Button asChild variant="light" size="lg">
            <Link to={to('/contact')}>
              {t.closing.cta}
              {arrow}
            </Link>
          </Button>
        </Container>
      </section>
    </>
  )
}
