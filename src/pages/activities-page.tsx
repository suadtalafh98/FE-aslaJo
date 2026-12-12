import { activitiesHeroImage, ActivitiesTabs } from '@/features/activities'
import { ProjectCard } from '@/features/adaptlab'
import { socialImage } from '@/shared/assets'
import { useCopy, type Localized } from '@/shared/i18n'
import { usePageMeta } from '@/shared/seo'
import { Container, Text } from '@/shared/ui'

import { PageHero } from './components/page-hero'

const content = {
  ar: {
    title: 'أنشطتنا ومبادراتنا',
    eyebrow: 'قصص حقيقية، عمل حقيقي',
    description:
      'أرشيف بصري لأنشطة أرض السنديان في الميدان، من قاعات المحاضرات إلى الوديان والتلال.',
  },
  en: {
    title: 'Activities & Initiatives',
    eyebrow: 'Real Stories, Real Action',
    description:
      'A visual archive of Ard Al-Sindyan in the field, from lecture halls to valleys and hills.',
  },
} satisfies Localized<{ title: string; eyebrow: string; description: string }>

export function ActivitiesPage() {
  const t = useCopy(content)
  usePageMeta({
    title: t.title,
    description: t.description,
    path: '/activities',
    image: socialImage,
  })

  return (
    <>
      <PageHero picture={activitiesHeroImage} eyebrow={t.eyebrow} title={t.title}>
        <Text variant="lead" tone="inverse-muted" className="max-w-2xl">
          {t.description}
        </Text>
      </PageHero>

      <Container className="grid gap-16 py-16 lg:gap-24 lg:py-24">
        <ProjectCard />
        <ActivitiesTabs />
      </Container>
    </>
  )
}
