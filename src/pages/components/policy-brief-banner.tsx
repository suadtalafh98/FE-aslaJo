import { ArrowLeft, FileText } from 'lucide-react'

import { Link } from 'react-router'

import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { Button, Container, Eyebrow } from '@/shared/ui'

interface PolicyBriefCopy {
  eyebrow: string
  source: string
  title: string
  subtitle: string
  cta: string
}

const content = {
  ar: {
    eyebrow: 'موجز سياسات',
    source: 'AdaptLab Youth · ASLA',
    title: 'من التكيّف إلى تجنّب سوء التكيّف',
    subtitle: 'نحو ممارسات زراعية مستدامة في مواجهة التغيّر المناخي في الأردن',
    cta: 'اقرأ موجز السياسات',
  },
  en: {
    eyebrow: 'Policy Brief',
    source: 'AdaptLab Youth · ASLA',
    title: 'From Adaptation to Avoiding Maladaptation',
    subtitle: 'Towards sustainable agricultural practices in the face of climate change in Jordan',
    cta: 'Read the policy brief',
  },
} satisfies Localized<PolicyBriefCopy>

/** Highlight strip linking to the AdaptLab Youth policy brief page. */
export function PolicyBriefBanner() {
  const t = useCopy(content)
  const { to } = useLocale()

  return (
    <section aria-labelledby="policy-brief-title" className="bg-muted py-12 lg:py-16">
      <Container className="grid items-center gap-8 lg:grid-cols-[auto_1fr_auto] lg:gap-16">
        <div className="flex items-start gap-5">
          <FileText aria-hidden strokeWidth={1.5} className="size-12 shrink-0 text-deep" />
          <div className="grid gap-2">
            <Eyebrow className="text-foreground">{t.eyebrow}</Eyebrow>
            <p className="text-caption text-muted-foreground lg:ps-11">{t.source}</p>
          </div>
        </div>

        <div className="grid gap-3">
          <h2 id="policy-brief-title" className="text-title font-bold">
            {t.title}
          </h2>
          <p className="text-muted-foreground">{t.subtitle}</p>
        </div>

        <Button asChild size="lg" className="justify-self-start">
          <Link to={to('/activities/policy-brief')}>
            {t.cta}
            <ArrowLeft aria-hidden data-directional />
          </Link>
        </Button>
      </Container>
    </section>
  )
}
