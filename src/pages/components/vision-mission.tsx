import { fieldPhoto } from '@/features/activities'
import { images } from '@/shared/assets'
import { useCopy, type Localized } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { Container, Eyebrow, ResponsiveImage, TreeRings } from '@/shared/ui'

const content = {
  ar: {
    eyebrow: 'الجذع — قلب أرض السنديان',
    vision: {
      title: 'رؤيتنا',
      body: 'تتطلع الجمعية إلى مستقبل مستدام وعادل يتم فيه تمكين النساء والشباب والمجموعات المتنوعة في الأردن للتكيف مع التحديات المناخية والمشاركة في صياغة السياسات والخطط الوطنية. ومن خلال مبادرات شمولية للتدريب وبناء القدرات، تسعى الجمعية إلى ترسيخ ثقافة الابتكار والحوار والتعاون بين المجتمع وصناع القرار، بما يسهم في تحقيق تنمية اقتصادية واجتماعية شاملة ومستدامة في الأردن.',
    },
    mission: {
      title: 'رسالتنا',
      body: 'نسعى إلى حماية البيئة الأردنية وتعزيز استدامة مواردها الطبيعية من خلال نشر الوعي والمعرفة العلمية، وتنفيذ ودعم المبادرات البيئية والمجتمعية، وتنظيم الأنشطة التوعوية والتفاعلية التي تشجع الأفراد والمجتمعات على المشاركة الفاعلة في العمل البيئي.',
    },
  },
  en: {
    eyebrow: 'The Trunk — Heart of Ard Al-Sindyan',
    vision: {
      title: 'Our Vision',
      body: 'The Association envisions a sustainable and equitable future where women, youth, and diverse groups in Jordan are empowered to adapt to climate challenges and participate in shaping national policies and plans. Through inclusive training and capacity-building initiatives, the Association seeks to foster a culture of innovation, dialogue, and cooperation between communities and decision-makers, contributing to inclusive and sustainable economic and social development in Jordan.',
    },
    mission: {
      title: 'Our Mission',
      body: "We strive to protect Jordan's environment and promote the sustainability of its natural resources through environmental awareness, scientific knowledge, supporting environmental and community initiatives, and organizing educational and interactive activities that encourage individuals and communities to actively participate in environmental action.",
    },
  },
} satisfies Localized<{
  eyebrow: string
  vision: { title: string; body: string }
  mission: { title: string; body: string }
}>

/** Background photo of each card; decorative, so the text carries the meaning. */
const cards = [
  { key: 'vision', picture: images.visionMission, overlay: 'bg-deep/80', title: 'text-accent' },
  {
    key: 'mission',
    picture: fieldPhoto('northern-jordan-valley', 1),
    overlay: 'bg-inverse/80',
    title: 'text-secondary',
  },
] as const

/** "The trunk": vision and mission as two photo-backed cards on deep green. */
export function VisionMission() {
  const t = useCopy(content)

  return (
    <section
      aria-labelledby="vision-title"
      className="relative isolate overflow-hidden bg-inverse text-inverse-foreground"
    >
      <TreeRings className="absolute top-1/2 left-1/2 -z-10 size-[56rem] -translate-1/2 text-inverse-foreground/10" />
      <Container className="grid gap-12 py-24 lg:py-32">
        <Eyebrow tone="inverse" className="justify-center">
          {t.eyebrow}
        </Eyebrow>
        <div className="grid gap-6 lg:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.key}
              className="relative isolate grid min-h-96 content-end gap-6 overflow-hidden rounded-3xl p-8 reveal lg:p-12"
            >
              <ResponsiveImage
                picture={card.picture}
                alt=""
                sizes="(min-width: 1024px) 50vw, 100vw"
                pictureClassName="absolute inset-0 -z-20"
              />
              <div aria-hidden className={cn('absolute inset-0 -z-10', card.overlay)} />
              <h2
                id={card.key === 'vision' ? 'vision-title' : undefined}
                className={cn('text-heading', card.title)}
              >
                {t[card.key].title}
              </h2>
              <p className="text-lead">{t[card.key].body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
