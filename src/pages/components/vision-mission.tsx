import { useCopy, type Localized } from '@/shared/i18n'
import { Container, Eyebrow, TreeRings } from '@/shared/ui'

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

/** "The trunk": vision and mission side by side on deep green, with growth rings behind. */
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
        <div className="grid gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-16">
          <article className="grid content-start gap-6 reveal">
            <h2 id="vision-title" className="text-heading text-accent">
              {t.vision.title}
            </h2>
            <p className="text-lead">{t.vision.body}</p>
          </article>
          <div aria-hidden className="hidden w-px bg-inverse-foreground/25 lg:block" />
          <article className="grid content-start gap-6 reveal">
            <h2 className="text-heading text-secondary">{t.mission.title}</h2>
            <p className="text-lead text-inverse-muted-foreground">{t.mission.body}</p>
          </article>
        </div>
      </Container>
    </section>
  )
}
