import { ArrowLeft, ChevronDown } from 'lucide-react'
import { Link } from 'react-router'

import { FieldGallery, fieldPhoto } from '@/features/activities'
import { images, socialImage, type Picture } from '@/shared/assets'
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
  Slider,
  type SliderLabels,
  Text,
  TreeRings,
} from '@/shared/ui'

import { PolicyBriefBanner } from './components/policy-brief-banner'
import { SectionIntro } from './components/section-intro'

interface HomeCopy {
  meta: { title: string; description: string }
  hero: {
    /** Page heading, kept for screen readers and SEO; the hero itself is photos only. */
    titleLines: string[]
    /** Organisation name shown over the photos. */
    name: string
    /** Slogan shown under the name. */
    slogan: string
    /** One per hero photo, in order. */
    imageAlts: string[]
    slider: SliderLabels
    scroll: string
  }
  roots: { eyebrow: string; title: string; body: string; cta: string; imageAlt: string }
  branches: {
    eyebrow: string
    title: string
    items: { title: string; body: string }[]
  }
  leaves: { eyebrow: string; title: string; intro: string; cta: string }
  fruits: {
    title: string
    body: string
    cta: string
    imageAlt: string
  }
}

const content = {
  ar: {
    meta: {
      title: 'الرئيسية',
      description:
        'في أرض السنديان، نؤمن أن حماية البيئة تبدأ بالوعي، وتنمو بالمعرفة، وتتحقق بالعمل المشترك.',
    },
    hero: {
      titleLines: ['الأرض أمانة...', 'وحمايتها مسؤوليتنا.'],
      name: 'جمعية أرض السنديان للتنمية البيئية',
      slogan: 'من الميدان إلى طاولات صنع القرار نحو قرارات مناخية عادلة',
      imageAlts: [
        'جلسة نقاشية رفيعة المستوى حول الشراكات في العمل المناخي',
        'جلسة حوارية مجتمعية نظمتها أرض السنديان في العقبة',
        'لقاء مع أبناء المجتمع المحلي في وادي الأردن الأوسط',
        'جلسة نقاش جماعية في وادي الأردن الشمالي',
        'مشاركون في جلسة حوارية في العقبة',
      ],
      slider: {
        region: 'صور من أنشطة أرض السنديان',
        previous: 'الصورة السابقة',
        next: 'الصورة التالية',
        goTo: (i, n) => `الصورة ${i} من ${n}`,
      },
      scroll: 'مرّر للأسفل',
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
      title: 'نطاق أعمالنا',
      items: [
        {
          title: 'المعرفة العلمية',
          body: 'بناء القدرات ورفع الوعي بالتغير المناخي والقضايا المناخية.',
        },
        {
          title: 'تعزيز المشاركة المجتمعية',
          body: 'إشراك الشباب والفئات الأكثر هشاشة في صنع القرار، وتقييم السياسات.',
        },
        {
          title: 'التمكين الشبابي والمجتمعي',
          body: 'دعم الأنشطة والمبادرات التي تجمع بين المسؤولية البيئية والمشاركة المجتمعية ودعم الحلول المحلية.',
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
      title: 'البيئة مسؤولية تجمعنا.',
      body: 'نؤمن أن التغيير الحقيقي يبدأ عندما تتحول المعرفة إلى سلوك، والوعي إلى مشاركة، والعمل الفردي إلى أثر جماعي.',
      cta: 'تواصل معنا',
      imageAlt: 'متطوعون من أرض السنديان يزرعون الشتلات في أصص خلال ورشة زراعة',
    },
  },
  en: {
    meta: {
      title: 'Home',
      description:
        'At Ard Al-Sindyan, we believe environmental protection begins with awareness, grows through knowledge, and becomes reality through collective action.',
    },
    hero: {
      titleLines: ['The Earth Is Our Responsibility.', 'Protecting It Is Our Mission.'],
      name: 'Ard Al-Sindyan Association for Environmental Development',
      slogan: 'From the field to the decision-making table, towards just climate decisions',
      imageAlts: [
        'A high-level panel discussion on partnerships in climate action',
        'A community dialogue session run by Ard Al-Sindyan in Aqaba',
        'A meeting with local residents in the Central Jordan Valley',
        'A group discussion in the Northern Jordan Valley',
        'Participants in a dialogue session in Aqaba',
      ],
      slider: {
        region: 'Photos from Ard Al-Sindyan activities',
        previous: 'Previous photo',
        next: 'Next photo',
        goTo: (i, n) => `Photo ${i} of ${n}`,
      },
      scroll: 'Scroll',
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
      title: 'Our Scope of Work',
      items: [
        {
          title: 'Scientific Knowledge',
          body: 'Building capacity and raising awareness of climate change and climate issues.',
        },
        {
          title: 'Strengthening Community Participation',
          body: 'Involving young people and the most vulnerable groups in decision-making and policy evaluation.',
        },
        {
          title: 'Youth and Community Empowerment',
          body: 'Supporting activities and initiatives that combine environmental responsibility with community participation and support local solutions.',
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
      title: 'Environmental Protection Brings Us Together.',
      body: 'We believe meaningful change begins when knowledge becomes action, awareness becomes participation, and individual efforts grow into collective impact.',
      cta: 'Contact Us',
      imageAlt: 'Ard Al-Sindyan volunteers potting seedlings during a planting workshop',
    },
  },
} satisfies Localized<HomeCopy>

/** Home page photography, chosen from the field-session photos. */
const photos = {
  hero: [
    images.panelDiscussion,
    fieldPhoto('aqaba', 1),
    fieldPhoto('central-jordan-valley', 2),
    fieldPhoto('northern-jordan-valley', 1),
    fieldPhoto('aqaba', 5),
  ],
  roots: fieldPhoto('central-jordan-valley', 1),
  branchWide: images.knowledgeSession,
  branchMedium: images.policySession,
  branchSmall: images.communityEmpowerment,
  fruits: images.contactUs,
}

const arrow = <ArrowLeft aria-hidden data-directional />

/** Visual treatment of the four "branches" cards, in order. */
interface BranchStyle {
  card: string
  number: string
  body: string
  image?: Picture
  /** With `sizes`, turns `image` into a full-card background under this tint. */
  overlay?: string
  sizes?: string
}

const branchStyles: BranchStyle[] = [
  {
    card: 'bg-deep text-deep-foreground lg:col-span-7',
    number: 'text-accent',
    body: 'text-deep-muted-foreground',
    image: photos.branchWide,
    overlay: 'bg-deep/60',
    sizes: '(min-width: 1024px) 58vw, 100vw',
  },
  {
    card: 'bg-inverse text-inverse-foreground lg:col-span-5',
    number: 'text-inverse-foreground/40',
    body: 'text-inverse-muted-foreground',
    image: photos.branchMedium,
    overlay: 'bg-inverse/70',
    sizes: '(min-width: 1024px) 42vw, 100vw',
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
      <h1 className="sr-only">{t.hero.titleLines.join(' ')}</h1>
      <div className="relative">
        <Slider
          labels={t.hero.slider}
          pauseOnHover={false}
          className="h-[calc(100svh-4.5rem)] min-h-96 bg-deep"
          slides={photos.hero.map((picture, index) => (
            <ResponsiveImage
              key={index}
              picture={picture}
              alt={t.hero.imageAlts[index] ?? ''}
              sizes="100vw"
              priority={index === 0}
              pictureClassName="block size-full"
            />
          ))}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-deep via-deep/50 to-deep/10"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-20 z-[5] lg:bottom-28">
          <Container className="grid max-w-5xl justify-items-center gap-6 text-center text-inverse-foreground">
            <LeafOutline className="h-10 text-accent" />
            <p className="text-title leading-tight font-bold text-balance drop-shadow-lg sm:text-heading">
              {t.hero.name}
            </p>
            <span aria-hidden className="h-1 w-16 rounded-full bg-accent" />
            <p className="max-w-3xl rounded-full bg-deep/50 px-6 py-3 text-lead font-medium text-balance text-inverse-foreground backdrop-blur-sm">
              {t.hero.slogan}
            </p>
          </Container>
        </div>
        <a
          href="#roots"
          className="absolute end-6 bottom-6 z-10 hidden flex-col items-center gap-1 rounded-full bg-deep/60 px-4 py-2 text-caption text-inverse-foreground sm:flex lg:end-8"
        >
          {t.hero.scroll}
          <ChevronDown aria-hidden className="size-4 motion-safe:animate-bounce" />
        </a>
      </div>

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
              const { image, overlay, sizes } = style
              const backgroundPhoto = image && overlay && sizes ? { image, overlay, sizes } : null
              return (
                <li
                  key={item.title}
                  className={cn(
                    'relative isolate flex min-h-80 overflow-hidden reveal',
                    style.card,
                    index === 2 && 'sm:grid sm:grid-cols-2',
                    index === 2 && index === t.branches.items.length - 1 && 'lg:col-span-12',
                  )}
                >
                  {backgroundPhoto && (
                    <>
                      <ResponsiveImage
                        picture={backgroundPhoto.image}
                        alt=""
                        sizes={backgroundPhoto.sizes}
                        pictureClassName="absolute inset-0 -z-20"
                      />
                      <div
                        aria-hidden
                        className={cn('absolute inset-0 -z-10', backgroundPhoto.overlay)}
                      />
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
                      sizes="50vw"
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
            <SectionIntro id="fruits-title" title={t.fruits.title} />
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
          <div className="reveal">
            <ResponsiveImage
              picture={photos.fruits}
              alt={t.fruits.imageAlt}
              sizes="(min-width: 1024px) 32rem, 90vw"
              pictureClassName="mx-auto block aspect-[4/5] w-full max-w-lg overflow-hidden rounded-e-[12rem]"
            />
          </div>
        </Container>
      </section>
    </>
  )
}
