import { ArrowLeft, Leaf } from 'lucide-react'

import { images, socialImage } from '@/shared/assets'
import { useCopy, type Localized } from '@/shared/i18n'
import { usePageMeta } from '@/shared/seo'
import {
  buttonVariants,
  ContactDetails,
  Container,
  Eyebrow,
  ResponsiveImage,
  SocialLinks,
  Text,
} from '@/shared/ui'

const content = {
  ar: {
    meta: {
      title: 'تواصل معنا',
      description:
        'سواء كان لديك استفسار عام، أو رغبة في التطوع، أو فكرة لمبادرة بيئية أو تعاون، يسعدنا أن نسمع منك.',
    },
    eyebrow: 'لننمُ معاً',
    title: { before: 'كل خطوة نحو', highlight: 'بيئة أفضل', after: 'تبدأ بالتواصل.' },
    cta: 'لنتواصل معاً',
    note: 'من إربد، نحو مستقبل أكثر اخضراراً',
    photo: {
      alt: 'شجرة سنديان في طبيعة متوسطية خضراء',
      caption: 'جذور في الأرض. أثر في المستقبل.',
      index: '01 / أرض السنديان',
      stamp: { before: 'معاً نحمي', highlight: 'ما نحب' },
    },
    direct: {
      kicker: 'نحن أقرب مما تظن',
      title: 'تواصل معنا مباشرة',
      body: 'اختر الطريقة الأنسب لك، ولنبدأ حواراً يصنع فرقاً.',
    },
    follow: {
      title: 'لنبقَ على تواصل',
      body: 'قصصنا من الميدان، ومبادراتنا القادمة. كن جزءاً من الرحلة.',
    },
    newTab: '(يفتح في نافذة جديدة)',
  },
  en: {
    meta: {
      title: 'Contact',
      description:
        "Whether you have a general question, want to volunteer, or have an idea for an environmental initiative or collaboration, we'd love to hear from you.",
    },
    eyebrow: "Let's Grow Together",
    title: {
      before: 'Every step toward',
      highlight: 'a greener future',
      after: 'starts with a hello.',
    },
    cta: "Let's connect",
    note: 'From Irbid, toward a greener tomorrow',
    photo: {
      alt: 'An oak tree in a green Mediterranean landscape',
      caption: 'Rooted in the earth. Growing a better future.',
      index: '01 / Ard Al-Sindyan',
      stamp: { before: 'Together for', highlight: 'Nature' },
    },
    direct: {
      kicker: "We're just a hello away",
      title: 'Get in touch directly',
      body: "Choose what works for you. Let's start a conversation that makes a difference.",
    },
    follow: {
      title: "Let's stay connected",
      body: "Stories from the field and what's coming next. Be part of the journey.",
    },
    newTab: '(opens in a new tab)',
  },
} satisfies Localized<ContactPageCopy>

interface ContactPageCopy {
  meta: { title: string; description: string }
  eyebrow: string
  /** One line each; the middle line is highlighted. */
  title: { before: string; highlight: string; after: string }
  cta: string
  note: string
  photo: {
    alt: string
    caption: string
    index: string
    stamp: { before: string; highlight: string }
  }
  direct: { kicker: string; title: string; body: string }
  follow: { title: string; body: string }
  newTab: string
}

export function ContactPage() {
  const t = useCopy(content)
  usePageMeta({ ...t.meta, path: '/contact', image: socialImage })

  return (
    <>
      <section aria-labelledby="page-title" className="overflow-x-clip">
        <Container className="grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-2 lg:gap-20 lg:py-20">
          <div className="grid justify-items-start gap-6">
            <Eyebrow>
              {t.eyebrow}
              <Leaf aria-hidden className="size-4" />
            </Eyebrow>
            <h1
              id="page-title"
              className="text-heading text-emphasis ltr:text-[clamp(2rem,1.2rem+2.2vw,3.5rem)]"
            >
              <span className="block">{t.title.before} </span>
              <span className="block text-leaf">{t.title.highlight} </span>
              <span className="block">{t.title.after}</span>
            </h1>
            <Text variant="lead" tone="muted" className="max-w-xl text-start">
              {t.meta.description}
            </Text>
            <a href="#contact-channels" className={buttonVariants({ size: 'lg' })}>
              {t.cta}
              <ArrowLeft aria-hidden data-directional />
            </a>
            <p className="flex items-center gap-2 text-caption text-muted-foreground">
              <span aria-hidden className="size-1.5 rounded-full bg-leaf" />
              {t.note}
            </p>
          </div>

          <OakPhoto copy={t.photo} />
        </Container>
      </section>

      <section id="contact-channels" aria-labelledby="contact-channels-title">
        <Container>
          <div className="grid gap-8 border-t border-border py-12 lg:py-16">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
              <div className="grid gap-2">
                <p className="text-label text-muted-foreground">{t.direct.kicker}</p>
                <Text id="contact-channels-title" variant="subheading" tone="emphasis">
                  {t.direct.title}
                </Text>
              </div>
              <Text tone="muted" className="max-w-md text-start">
                {t.direct.body}
              </Text>
            </div>
            <ContactDetails variant="cards" newTabLabel={t.newTab} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="follow-title" className="pb-16 lg:pb-24">
        <Container>
          <div className="flex flex-col gap-6 rounded-lg bg-muted p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-border-strong/40 text-emphasis">
                <Leaf aria-hidden strokeWidth={1.3} className="size-6" />
              </span>
              <div className="grid gap-1">
                <Text id="follow-title" variant="title" tone="emphasis" as="h2">
                  {t.follow.title}
                </Text>
                <Text tone="muted" className="text-start">
                  {t.follow.body}
                </Text>
              </div>
            </div>
            <SocialLinks variant="buttons" newTabLabel={t.newTab} className="lg:shrink-0" />
          </div>
        </Container>
      </section>
    </>
  )
}

/** Arched oak photo with an offset outline, a caption and a round stamp on its edge. */
function OakPhoto({ copy }: { copy: ContactPageCopy['photo'] }) {
  return (
    <div className="mx-auto w-[90%] max-w-lg lg:w-full lg:max-w-none">
      <div className="relative">
        <div
          aria-hidden
          className="absolute inset-0 -translate-y-3 rounded-t-[15rem] rounded-b-md border border-border ltr:-translate-x-5 rtl:translate-x-5"
        />
        <div className="relative h-96 overflow-hidden rounded-t-[15rem] rounded-b-md sm:h-[28rem] lg:h-[31rem]">
          <ResponsiveImage
            picture={images.contactOak}
            alt={copy.alt}
            sizes="(min-width: 1024px) 45vw, 90vw"
            priority
            className="object-[39%_center]"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-deep/80 to-transparent"
          />
          <p className="absolute inset-x-6 bottom-6 flex items-center gap-3 text-label text-inverse-foreground">
            <Leaf aria-hidden className="size-5 shrink-0" />
            {copy.caption}
          </p>
        </div>
        <p className="absolute -end-5 top-1/2 grid size-28 -rotate-9 place-content-center justify-items-center rounded-full border border-border bg-background text-center text-caption text-emphasis outline-4 outline-background lg:-end-7">
          <Leaf aria-hidden className="mb-1 size-5" />
          <span>{copy.stamp.before} </span>
          <strong>{copy.stamp.highlight}</strong>
        </p>
      </div>
      <p className="mt-3 text-end text-caption text-muted-foreground">{copy.index}</p>
    </div>
  )
}
