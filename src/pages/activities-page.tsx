import { projectContent, projectPhotos } from '@/features/adaptlab'
import { dialogueContent, dialogueHero } from '@/features/climate-dialogue'
import { muntijatContent, muntijatPhotos } from '@/features/muntijat'
import { images, socialImage } from '@/shared/assets'
import { useCopy, type Localized } from '@/shared/i18n'
import { usePageMeta } from '@/shared/seo'
import { Container, ResponsiveImage, Text } from '@/shared/ui'

import { PageHero } from './components/page-hero'
import { PhotoSlot } from './components/photo-slot'
import { ProjectCard } from './components/project-card'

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
  const muntijat = useCopy(muntijatContent)
  const dialogue = useCopy(dialogueContent)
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

      <Container className="grid gap-8 py-16 lg:gap-12 lg:py-24">
        <ProjectCard
          path="/activities/adaptlab-youth"
          name={adaptlab.name}
          nameLang="en"
          tagline={adaptlab.tagline}
          media={
            <ResponsiveImage
              picture={projectPhotos.hero}
              alt=""
              sizes="(min-width: 768px) 55vw, 100vw"
              pictureClassName="block aspect-[3/2] overflow-hidden md:aspect-auto md:h-full"
              className="transition-transform duration-(--duration-slow) ease-(--ease-standard) motion-safe:group-hover:scale-105"
            />
          }
        >
          <h3 className="text-body font-bold">{adaptlab.why.title}</h3>
          <p className="text-deep-muted-foreground">{adaptlab.why.conclusion}</p>
        </ProjectCard>
        <ProjectCard
          path="/activities/muntijat"
          name={muntijat.name}
          tagline={muntijat.tagline}
          media={
            <PhotoSlot
              tone="earth"
              picture={muntijatPhotos.hero}
              alt=""
              placeholder={muntijat.placeholders.photos.hero}
              sizes="(min-width: 768px) 55vw, 100vw"
              className="aspect-[3/2] md:aspect-auto md:h-full"
            />
          }
        >
          <h3 className="text-body font-bold">{muntijat.about.title}</h3>
          <p className="text-deep-muted-foreground">{muntijat.about.body}</p>
        </ProjectCard>
        <ProjectCard
          path="/activities/climate-dialogue"
          name={dialogue.name}
          tagline={dialogue.tagline}
          media={
            <PhotoSlot
              picture={dialogueHero}
              alt=""
              placeholder={dialogue.placeholders.hero}
              sizes="(min-width: 768px) 55vw, 100vw"
              className="aspect-[3/2] md:aspect-auto md:h-full"
            />
          }
        >
          <h3 className="text-body font-bold">{dialogue.about.title}</h3>
          <p className="text-deep-muted-foreground">{dialogue.about.body}</p>
        </ProjectCard>
      </Container>
    </>
  )
}
