import { socialImage } from '@/shared/assets'
import { useCopy, type Localized } from '@/shared/i18n'
import { usePageMeta } from '@/shared/seo'
import { ContactDetails, Container, Eyebrow, SocialLinks, Text, TreeRings } from '@/shared/ui'

const content = {
  ar: {
    meta: {
      title: 'تواصل معنا',
      description:
        'سواء كان لديك استفسار عام، أو رغبة في التطوع، أو فكرة لمبادرة بيئية أو تعاون، يسعدنا أن نسمع منك.',
    },
    eyebrow: 'لننمُ معاً',
    title: 'كل خطوة نحو بيئة أفضل تبدأ بالتواصل.',
    direct: {
      title: 'تواصل معنا مباشرة',
      body: 'راسلنا عبر البريد الإلكتروني أو اتصل بنا أو زرنا في مقرنا في إربد للاستفسار عن التطوع والتعاون والمبادرات البيئية.',
    },
    follow: 'تابع أخبار أرض السنديان وأنشطتها',
    newTab: '(يفتح في نافذة جديدة)',
  },
  en: {
    meta: {
      title: 'Contact',
      description:
        "Whether you have a general question, want to volunteer, or have an idea for an environmental initiative or collaboration, we'd love to hear from you.",
    },
    eyebrow: "Let's Grow Together",
    title: 'Every Step Towards a Better Environment Begins with Connection.',
    direct: {
      title: 'Reach us directly',
      body: 'Email us, call us, or visit our office in Irbid to ask about volunteering, collaboration and environmental initiatives.',
    },
    follow: "Follow Ard Al-Sindyan's news and activities",
    newTab: '(opens in a new tab)',
  },
} satisfies Localized<{
  meta: { title: string; description: string }
  eyebrow: string
  title: string
  direct: { title: string; body: string }
  follow: string
  newTab: string
}>

export function ContactPage() {
  const t = useCopy(content)
  usePageMeta({ ...t.meta, path: '/contact', image: socialImage })

  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden">
      <TreeRings className="absolute -start-48 top-1/2 -z-10 size-[44rem] -translate-y-1/2 text-border" />
      <Container className="grid min-h-[70dvh] items-center gap-16 py-20 lg:grid-cols-2 lg:gap-24 lg:py-28">
        <div className="grid content-start gap-7">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <Text id="page-title" variant="display" tone="emphasis" as="h1">
            {t.title}
          </Text>
          <Text variant="lead" tone="muted" className="max-w-xl">
            {t.meta.description}
          </Text>
        </div>

        <div className="grid content-start gap-8">
          <div className="grid gap-4">
            <Text variant="label" tone="muted" as="h2">
              {t.direct.title}
            </Text>
            <Text variant="lead" tone="muted">
              {t.direct.body}
            </Text>
          </div>
          <ContactDetails variant="rows" newTabLabel={t.newTab} />
          <div className="grid gap-4">
            <Text variant="label" tone="muted" as="h2">
              {t.follow}
            </Text>
            <SocialLinks variant="rows" newTabLabel={t.newTab} />
          </div>
        </div>
      </Container>
    </section>
  )
}
