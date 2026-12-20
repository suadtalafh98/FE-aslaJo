import { images, socialImage } from '@/shared/assets'
import { useCopy, type Localized } from '@/shared/i18n'
import { usePageMeta } from '@/shared/seo'
import { BranchLine, Container, OrnamentalNumber, Text } from '@/shared/ui'

import { PageHero } from './components/page-hero'
import { SectionIntro } from './components/section-intro'
import { VisionMission } from './components/vision-mission'

interface AboutCopy {
  meta: { title: string; description: string }
  hero: { eyebrow: string; title: string }
  who: { title: string; paragraphs: string[]; areasTitle: string; areas: string[] }
  objectives: {
    eyebrow: string
    title: string
    goal: { title: string; body: string }
    items: string[]
  }
}

const content = {
  ar: {
    meta: {
      title: 'من نحن',
      description:
        'جمعية شبابية بيئية بقيادة نسائية في إربد، تمكّن النساء والشباب والفئات الأكثر هشاشة في الأردن من التكيف مع التغيرات المناخية والمشاركة في صنع السياسات المناخية.',
    },
    hero: {
      eyebrow: 'جمعية أرض السنديان للتنمية البيئية',
      title: 'صوت للمجتمعات، ومساحة للتغيير، وأثر يمتد للمستقبل',
    },
    who: {
      title: 'من نحن',
      paragraphs: [
        'جمعية شبابية بيئية بقيادة نسائية، تأسست عام 2022 بموجب تسجيل رسمي لدى وزارة التنمية الاجتماعية / اختصاص وزارة البيئة، ويقع مقرها الرئيسي في محافظة إربد. تهدف إلى تمكين النساء والشباب والفئات الأكثر هشاشة في المجتمع الأردني من التكيف مع التغيرات المناخية الحالية والمتوقع حدوثها، وذلك من خلال منهجية متكاملة تبدأ برفع الوعي وبناء القدرات، مرورًا بتعزيز دورهم في متابعة وتقييم السياسات والخطط الوطنية، وانتهاءً بإشراكهم في عمليات صنع السياسات والقرارات المناخية.',
        'وتهدف الجمعية إلى تقليص الفجوة بين السياسات الوطنية واحتياجات الفئات الهشة، وتعزيز ثقافة الابتكار والحوار والتعاون بين المجتمعات المحلية وأصحاب القرار في الأردن.',
      ],
      areasTitle: 'تعمل الجمعية في مجالات رئيسية تشمل:',
      areas: [
        'التغير المناخي والتكيف.',
        'بناء القدرات في مجالات الزراعة الذكية مناخيًا وتعزيز الأمن الغذائي.',
        'المناصرة والسياسات البيئية.',
      ],
    },
    objectives: {
      eyebrow: 'ما نسعى إليه',
      title: 'أهدافنا',
      goal: {
        title: 'الهدف العام',
        body: 'تمكين النساء والشباب والفئات الأكثر هشاشة في الأردن من التكيف مع التغيرات المناخية، وتعزيز مشاركتهم الفاعلة في عمليات صنع القرار، ومتابعة وتقييم السياسات والخطط الوطنية، وذلك من خلال التدريب والتأهيل، وتطوير قنوات الحوار بين المجتمع وأصحاب القرار.',
      },
      items: [
        'حماية البيئة الأردنية.',
        'نشر الوعي والمعرفة البيئية.',
        'تعزيز المعرفة العلمية.',
        'دعم المبادرات البيئية والمجتمعية.',
        'تشجيع استدامة الموارد الطبيعية.',
        'تعزيز المشاركة المجتمعية في العمل البيئي.',
      ],
    },
  },
  en: {
    meta: {
      title: 'About',
      description:
        'A women-led youth environmental association in Irbid, empowering women, youth and the most vulnerable groups in Jordan to adapt to climate change and take part in climate decision-making.',
    },
    hero: {
      eyebrow: 'Ard Al-Sindyan Association for Environmental Development',
      title:
        'A voice for communities, a space for change, and an impact that reaches into the future',
    },
    who: {
      title: 'Who We Are',
      paragraphs: [
        "A women-led youth environmental association founded in 2022, officially registered with the Ministry of Social Development under the Ministry of Environment's jurisdiction, and headquartered in Irbid Governorate. It aims to empower women, youth, and the most vulnerable groups in Jordanian society to adapt to current and projected climate change. This is achieved through an integrated approach that begins with raising awareness and building capacity, proceeds to strengthening their role in monitoring and evaluating national policies and plans, and culminates in their engagement in climate policy- and decision-making processes.",
        'The association also seeks to bridge the gap between national policies and the needs of vulnerable groups, and to foster a culture of innovation, dialogue, and cooperation between local communities and decision-makers in Jordan.',
      ],
      areasTitle: 'Our main areas of work include:',
      areas: [
        'Climate change and adaptation.',
        'Capacity building in climate-smart agriculture and food security.',
        'Environmental advocacy and policy.',
      ],
    },
    objectives: {
      eyebrow: 'What we work towards',
      title: 'Our Objectives',
      goal: {
        title: 'Overall Goal',
        body: 'To empower women, youth, and the most vulnerable groups in Jordan to adapt to climate change and to enhance their active participation in decision-making processes and in the monitoring and evaluation of national policies and plans, through training, qualification, and developing channels of dialogue between communities and decision-makers.',
      },
      items: [
        "Protecting Jordan's environment.",
        'Promoting environmental awareness and knowledge.',
        'Enhancing scientific knowledge.',
        'Supporting environmental and community initiatives.',
        'Encouraging sustainable natural resource management.',
        'Promoting community participation in environmental action.',
      ],
    },
  },
} satisfies Localized<AboutCopy>

export function AboutPage() {
  const t = useCopy(content)
  usePageMeta({ ...t.meta, path: '/about', image: socialImage })

  return (
    <>
      <PageHero picture={images.about} eyebrow={t.hero.eyebrow} title={t.hero.title} />

      {/* ── Who we are ───────────────────────────────────────────────────── */}
      <section aria-labelledby="who-title" className="py-24 lg:py-32">
        <Container className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <Text id="who-title" variant="heading" tone="emphasis" as="h2">
            {t.who.title}
          </Text>
          <div className="grid gap-6 reveal">
            {t.who.paragraphs.map((paragraph) => (
              <Text key={paragraph} variant="lead">
                {paragraph}
              </Text>
            ))}
            <div className="grid gap-3 border-s-2 border-border-strong/40 ps-6">
              <p className="font-semibold text-emphasis">{t.who.areasTitle}</p>
              <ul className="grid list-disc gap-2 ps-5 text-muted-foreground">
                {t.who.areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <VisionMission />

      {/* ── Objectives ───────────────────────────────────────────────────── */}
      <section aria-labelledby="objectives-title" className="py-24 lg:py-32">
        <Container className="grid gap-10">
          <div className="grid gap-4">
            <SectionIntro
              id="objectives-title"
              eyebrow={t.objectives.eyebrow}
              title={t.objectives.title}
            />
            <BranchLine className="text-border-strong/40" />
          </div>
          <div className="grid gap-3 border-s-2 border-accent ps-6 reveal lg:max-w-4xl">
            <Text variant="subheading" tone="emphasis" as="h3">
              {t.objectives.goal.title}
            </Text>
            <Text variant="lead">{t.objectives.goal.body}</Text>
          </div>
          <ol className="grid gap-x-16 md:grid-cols-2">
            {t.objectives.items.map((item, index) => (
              <li
                key={item}
                className="flex items-baseline gap-6 border-b border-border py-7 text-lead reveal"
              >
                <OrnamentalNumber
                  value={index + 1}
                  className="text-subheading leading-none text-accent"
                />
                {item}
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  )
}
