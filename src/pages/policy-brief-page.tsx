import { ArrowRight, Download } from 'lucide-react'
import { Link } from 'react-router'

import { activitiesHeroImage } from '@/features/activities'
import { BriefArticle, briefDownloads, briefStats, topChallenges } from '@/features/policy-brief'
import { socialImage } from '@/shared/assets'
import { env } from '@/shared/config/env'
import { site } from '@/shared/config/site'
import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { JsonLd, usePageMeta } from '@/shared/seo'
import { Button, Container, Eyebrow, Stat, Text } from '@/shared/ui'

import { PageHero } from './components/page-hero'

interface PolicyBriefCopy {
  meta: { title: string; description: string }
  back: string
  eyebrow: string
  title: string
  subtitle: string
  preparedBy: string
  project: string
  intro: { eyebrow: string; title: string; body: string }
  download: string
  /** Label for the Arabic original, offered next to the translation on the English page. */
  downloadOriginal: string
  stats: {
    heading: string
    respondents: string
    adopted: string
    improved: (adopted: number) => string
    wantFinance: (total: number) => string
    note: string
  }
  challenges: { title: string; body: string }
  original: { title: string; body: string }
}

const content = {
  ar: {
    meta: {
      title: 'موجز سياسات: من التكيف إلى تجنب سوء التكيف',
      description:
        'موجز سياسات من أرض السنديان ضمن مشروع AdaptLab Youth: نحو ممارسات زراعية مستدامة في مواجهة التغير المناخي في الأردن.',
    },
    back: 'العودة إلى الأنشطة',
    eyebrow: 'موجز سياسات / AdaptLab Youth',
    title: 'من التكيف إلى تجنب سوء التكيف',
    subtitle: 'نحو ممارسات زراعية مستدامة في مواجهة التغير المناخي في الأردن',
    preparedBy: 'إعداد: جمعية أرض السنديان للتنمية البيئية (ASLA)',
    project: 'ضمن مشروع: AdaptLab Youth – الشباب في العمل المناخي',
    intro: {
      eyebrow: 'المعرفة والعمل المناخي',
      title: 'تقييم الأثر، لا مجرد تبني الممارسة.',
      body: 'موجز يستند إلى تجارب المزارعين وإفاداتهم الميدانية، ويدعو إلى تقييم أثر ممارسات التكيف على الموارد وسبل العيش، وليس الاكتفاء بتبنيها.',
    },
    download: 'تنزيل النص الأصلي',
    downloadOriginal: 'النص الأصلي',
    stats: {
      heading: 'من الاستبيان الميداني',
      respondents: 'استجابة مؤهلة للتحليل',
      adopted: 'مزارعاً تبنوا أو عدّلوا ممارسة',
      improved: (adopted) => `أبلغوا عن تحسن من أصل ${adopted}`,
      wantFinance: (total) => `طلبوا دعماً مالياً من أصل ${total}`,
      note: 'النتائج تعكس إفادات المشاركين، وليست تقديراً وطنياً أو قياساً مستقلاً لفاعلية الممارسات.',
    },
    challenges: {
      title: 'أبرز التحديات المناخية',
      body: 'عدد المزارعين من أصل 75؛ يمكن أن يذكر المشارك أكثر من تحدٍ.',
    },
    original: {
      title: 'النص الأصلي بالعربية',
      body: 'يُعرض النص الكامل كما ورد في الوثيقة المقدّمة، مع الحفاظ على الأرقام والإفادات وحدود النتائج.',
    },
  },
  en: {
    meta: {
      title: 'Policy Brief: From Adaptation to Avoiding Maladaptation',
      description:
        'A policy brief by Ard Al-Sindyan under the AdaptLab Youth project: towards sustainable agricultural practices in the face of climate change in Jordan.',
    },
    back: 'Back to activities',
    eyebrow: 'Policy Brief / AdaptLab Youth',
    title: 'From Adaptation to Avoiding Maladaptation',
    subtitle: 'Towards sustainable agricultural practices in the face of climate change in Jordan',
    preparedBy: 'Prepared by: Ard Al-Sindyan for Environmental Development (ASLA)',
    project: 'Project: AdaptLab Youth – Youth in Climate Action',
    intro: {
      eyebrow: 'Knowledge & Climate Action',
      title: 'Assess the impact, not just the adoption.',
      body: "Grounded in farmers' experiences and field testimonies, the brief calls for adaptation practices to be judged by their effect on resources and livelihoods, not merely by whether they were adopted.",
    },
    download: 'Download the brief',
    downloadOriginal: 'Arabic original',
    stats: {
      heading: 'From the field survey',
      respondents: 'qualified survey responses',
      adopted: 'farmers adopted or changed a practice',
      improved: (adopted) => `reported an improvement, out of ${adopted}`,
      wantFinance: (total) => `asked for financial support, out of ${total}`,
      note: "Results reflect participants' testimonies. They are not a national estimate or an independent measure of how well practices work.",
    },
    challenges: {
      title: 'Top climate challenges',
      body: 'Number of farmers out of 75; participants could name more than one challenge.',
    },
    original: {
      title: 'Full text',
      body: 'An English translation of the brief, which was written and published in Arabic. Figures, testimonies and stated limitations are unchanged; where the two differ, the Arabic original prevails.',
    },
  },
} satisfies Localized<PolicyBriefCopy>

const path = '/activities/policy-brief'

export function PolicyBriefPage() {
  const t = useCopy(content)
  const { locale, to } = useLocale()
  usePageMeta({ ...t.meta, path, image: socialImage })

  const backArrow = <ArrowRight aria-hidden data-directional />
  const downloadLink = (
    variant: 'outline' | 'primary',
    file: keyof typeof briefDownloads = locale,
    label = t.download,
  ) => (
    <Button asChild variant={variant} size="lg">
      <a href={briefDownloads[file].url} download={briefDownloads[file].file}>
        <Download aria-hidden />
        {label}
        <span className="text-caption opacity-70">{briefDownloads[file].tag}</span>
      </a>
    </Button>
  )

  return (
    <>
      <JsonLd
        data={{
          '@type': 'Report',
          name: t.meta.title,
          description: t.meta.description,
          inLanguage: locale,
          url: `${env.siteUrl}${to(path)}`,
          publisher: { '@type': 'NGO', name: site.legalName[locale] },
        }}
      />

      <PageHero
        picture={activitiesHeroImage}
        eyebrow={t.eyebrow}
        title={t.title}
        kicker={
          <Link
            to={to('/activities')}
            className="flex w-fit items-center gap-2 text-label text-inverse-muted-foreground hover:text-inverse-foreground [&_svg]:size-4 [&_svg[data-directional]]:ltr:-scale-x-100"
          >
            {backArrow}
            {t.back}
          </Link>
        }
      >
        <Text variant="lead" tone="inverse-muted" className="max-w-3xl">
          {t.subtitle}
        </Text>
        <div className="mt-4 grid gap-1 border-t border-inverse-foreground/20 pt-6 text-caption text-inverse-muted-foreground">
          <p>{t.preparedBy}</p>
          <p>
            <Link
              to={to('/activities/adaptlab-youth')}
              className="underline underline-offset-4 hover:text-inverse-foreground"
            >
              {t.project}
            </Link>
          </p>
        </div>
      </PageHero>

      {/* ── Intro + key figures ─────────────────────────────────────────── */}
      <section aria-labelledby="brief-intro-title" className="py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="grid content-start justify-items-start gap-6">
            <Eyebrow>{t.intro.eyebrow}</Eyebrow>
            <Text id="brief-intro-title" variant="heading" tone="emphasis" as="h2">
              {t.intro.title}
            </Text>
            <Text variant="lead" tone="muted">
              {t.intro.body}
            </Text>
            {downloadLink('outline')}
          </div>

          <div className="grid content-start gap-6">
            <h2 className="text-label font-bold">{t.stats.heading}</h2>
            <dl className="grid grid-cols-2 gap-x-6">
              <Stat value={briefStats.respondents} label={t.stats.respondents} className="py-6" />
              <Stat
                value={briefStats.adopted}
                label={t.stats.adopted}
                delay={150}
                className="py-6"
              />
              <Stat
                value={briefStats.improved}
                label={t.stats.improved(briefStats.adopted)}
                delay={300}
                className="py-6"
              />
              <Stat
                value={briefStats.wantFinance}
                label={t.stats.wantFinance(briefStats.respondents)}
                delay={450}
                className="py-6"
              />
            </dl>
            <p className="border-s-2 border-foreground ps-4 text-caption text-muted-foreground">
              {t.stats.note}
            </p>
          </div>
        </Container>
      </section>

      {/* ── Top challenges ──────────────────────────────────────────────── */}
      <section
        aria-labelledby="brief-challenges-title"
        className="border-y border-border bg-muted py-16 lg:py-20"
      >
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-24">
          <div className="grid content-start gap-3">
            <h2 id="brief-challenges-title" className="text-title font-bold">
              {t.challenges.title}
            </h2>
            <p className="text-caption text-muted-foreground">{t.challenges.body}</p>
          </div>
          <ul className="grid gap-6">
            {topChallenges.map((item) => (
              <li key={item.en} className="grid gap-2">
                <div className="flex items-baseline justify-between gap-4 text-caption">
                  <span>{item[locale]}</span>
                  <span className="shrink-0 tabular-nums" dir="ltr">
                    <strong className="font-bold">{item.count}</strong> / {briefStats.respondents}
                  </span>
                </div>
                <div aria-hidden className="h-2 bg-border">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${(item.count / briefStats.respondents) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Full text ───────────────────────────────────────────────────── */}
      <section aria-labelledby="brief-original-title" className="py-20 lg:py-28">
        <Container className="grid gap-12">
          <div className="grid max-w-3xl gap-3 lg:ms-[calc(15rem+5rem)]">
            <h2 id="brief-original-title" className="text-title font-bold">
              {t.original.title}
            </h2>
            <p className="text-caption text-muted-foreground">{t.original.body}</p>
          </div>

          <BriefArticle />

          <div className="flex flex-wrap gap-3 border-t border-border pt-10 lg:ms-[calc(15rem+5rem)]">
            {downloadLink('primary')}
            {locale === 'en' && downloadLink('outline', 'ar', t.downloadOriginal)}
            <Button asChild variant="outline" size="lg">
              <Link to={to('/activities')}>
                {backArrow}
                {t.back}
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
