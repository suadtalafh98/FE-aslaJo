import {
  FlaskConical,
  HeartHandshake,
  Leaf,
  type LucideIcon,
  Recycle,
  Sprout,
  Users,
} from 'lucide-react'

import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { Container, Icon, OrnamentalNumber, Text } from '@/shared/ui'

interface Value {
  icon: LucideIcon
  /** Name in both languages: the page language leads, the other is shown beneath it. */
  name: Localized<string>
  description: Localized<string>
}

const values: Value[] = [
  {
    icon: Leaf,
    name: { ar: 'المسؤولية البيئية', en: 'Environmental Responsibility' },
    description: {
      ar: 'نحمي الأرض بقرارات واعية في كل خطوة.',
      en: 'We protect the land with conscious choices at every step.',
    },
  },
  {
    icon: Recycle,
    name: { ar: 'الاستدامة', en: 'Sustainability' },
    description: {
      ar: 'نبني اليوم ما يبقى نافعًا للأجيال القادمة.',
      en: 'We build today what will still serve generations to come.',
    },
  },
  {
    icon: FlaskConical,
    name: { ar: 'المعرفة العلمية', en: 'Scientific Knowledge' },
    description: {
      ar: 'نستند إلى البحث والدليل في كل ما نقدّمه.',
      en: 'Research and evidence ground everything we offer.',
    },
  },
  {
    icon: Users,
    name: { ar: 'المشاركة المجتمعية', en: 'Community Participation' },
    description: {
      ar: 'نشرك الناس ليكونوا جزءًا من التغيير.',
      en: 'We bring people in to be part of the change.',
    },
  },
  {
    icon: HeartHandshake,
    name: { ar: 'التعاون', en: 'Collaboration' },
    description: {
      ar: 'نعمل يدًا بيد مع الشركاء والمتطوعين.',
      en: 'We work hand in hand with partners and volunteers.',
    },
  },
  {
    icon: Sprout,
    name: { ar: 'احترام الطبيعة', en: 'Respect for Nature' },
    description: {
      ar: 'نتعامل مع كل كائن حي بتقدير ورفق.',
      en: 'We treat every living thing with care and respect.',
    },
  },
]

const content = {
  ar: {
    eyebrow: 'ما يوجّهنا',
    title: 'قيمنا',
    intro: 'ستّ قيم نعود إليها في كل قرار، وتشكّل طريقتنا في العمل مع الطبيعة والناس.',
  },
  en: {
    eyebrow: 'What guides us',
    title: 'Our Values',
    intro: 'Six values we return to in every decision, shaping how we work with nature and people.',
  },
} satisfies Localized<{ eyebrow: string; title: string; intro: string }>

/** Six value cards: number, icon tile, name in both languages and a one-line description. */
export function ValuesGrid() {
  const t = useCopy(content)
  const { locale } = useLocale()
  const other = locale === 'ar' ? 'en' : 'ar'

  return (
    <section aria-labelledby="values-title" className="bg-muted py-24 lg:py-32">
      <Container className="grid gap-14 lg:gap-16">
        <header className="mx-auto grid max-w-2xl justify-items-center gap-5 text-center">
          <p className="rounded-full bg-accent/50 px-4 py-1.5 text-label text-accent-foreground">
            {t.eyebrow}
          </p>
          <Text id="values-title" variant="heading" tone="emphasis" as="h2">
            {t.title}
          </Text>
          <Text variant="lead" tone="muted" className="text-center">
            {t.intro}
          </Text>
        </header>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {values.map((value, index) => (
            <li
              key={value.name.en}
              className="group grid content-start gap-6 rounded-3xl border border-border bg-surface p-8 text-start shadow-xs transition duration-(--duration-normal) reveal hover:-translate-y-1 hover:border-border-strong/40 hover:shadow-md lg:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground transition-colors duration-(--duration-normal) group-hover:bg-primary-hover">
                  <Icon icon={value.icon} size="lg" />
                </span>
                <OrnamentalNumber
                  value={index + 1}
                  className="font-latin text-subheading leading-none font-bold text-secondary"
                />
              </div>

              <div className="grid gap-2">
                <h3 className="text-title font-bold text-emphasis">{value.name[locale]}</h3>
                <p
                  lang={other}
                  dir="auto"
                  className="text-start text-eyebrow text-muted-foreground uppercase"
                >
                  {value.name[other]}
                </p>
              </div>

              <p className="text-body text-muted-foreground">{value.description[locale]}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
