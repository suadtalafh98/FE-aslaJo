import { projectContent, projectPhotos } from '@/features/adaptlab'
import { ecoMediaContent, ecoMediaPhotos } from '@/features/eco-media'
import { lcoyContent, lcoyPhotos } from '@/features/lcoy'
import { images, socialImage } from '@/shared/assets'
import { useCopy, type Localized } from '@/shared/i18n'
import { usePageMeta } from '@/shared/seo'
import { Container, ResponsiveImage, Text } from '@/shared/ui'

import { PageHero } from './components/page-hero'
import { ProjectCard, projectCardMedia } from './components/project-card'

const content = {
  ar: {
    title: 'أنشطتنا ومبادراتنا',
    eyebrow: 'قصص حقيقية، عمل حقيقي',
    description: 'أرشيف بصري لأنشطة أرض السنديان في الميدان، من قاعات المحاضرات إلى الميدان.',
  },
  en: {
    title: 'Activities & Initiatives',
    eyebrow: 'Real Stories, Real Action',
    description:
      'A visual archive of Ard Al-Sindyan in the field, from lecture halls to the field.',
  },
} satisfies Localized<{ title: string; eyebrow: string; description: string }>

export function ActivitiesPage() {
  const t = useCopy(content)
  const adaptlab = useCopy(projectContent)
  const lcoy = useCopy(lcoyContent)
  const ecoMedia = useCopy(ecoMediaContent)
  usePageMeta({
    title: t.title,
    description: t.description,
    path: '/activities',
    image: socialImage,
  })

  return (
    <>
      <PageHero picture={images.activities} eyebrow={t.eyebrow} title={t.title}>
        <Text variant="lead" tone="inverse-muted" className="max-w-2xl">
          {t.description}
        </Text>
      </PageHero>

      <Container className="grid gap-6 py-16 lg:grid-cols-3 lg:py-20">
        <ProjectCard
          path="/activities/adaptlab-youth"
          name={adaptlab.name}
          nameLang="en"
          tagline={adaptlab.tagline}
          media={
            <ResponsiveImage
              picture={projectPhotos.hero}
              alt=""
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 40vw, 100vw"
              pictureClassName={`block overflow-hidden ${projectCardMedia}`}
              className="transition-transform duration-(--duration-slow) ease-(--ease-standard) motion-safe:group-hover:scale-105"
            />
          }
        />
        <ProjectCard
          path="/activities/lcoy"
          name={lcoy.name}
          tagline={lcoy.tagline}
          media={
            <ResponsiveImage
              picture={lcoyPhotos.hero}
              alt=""
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 40vw, 100vw"
              pictureClassName={`block overflow-hidden ${projectCardMedia}`}
            />
          }
        />
        <ProjectCard
          path="/activities/eco-media"
          name={ecoMedia.name}
          tagline={ecoMedia.tagline}
          media={
            <ResponsiveImage
              picture={ecoMediaPhotos.hero}
              alt=""
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 40vw, 100vw"
              pictureClassName={`block overflow-hidden ${projectCardMedia}`}
            />
          }
        />
      </Container>
    </>
  )
}
