import { fieldPhoto } from '@/features/activities'
import { NewsCard, newsArticles } from '@/features/news'
import { socialImage } from '@/shared/assets'
import { useCopy, type Localized } from '@/shared/i18n'
import { usePageMeta } from '@/shared/seo'
import { Container, Text } from '@/shared/ui'

import { PageHero } from './components/page-hero'

const content = {
  ar: {
    meta: {
      title: 'الأخبار',
      description:
        'آخر أخبار جمعية أرض السنديان للتنمية البيئية: المشاريع والجلسات الميدانية والإصدارات.',
    },
    eyebrow: 'الأخبار',
    title: 'من أرض السنديان',
    description: 'آخر أخبار مشاريعنا وجلساتنا الميدانية وإصداراتنا.',
    more: 'المزيد من الأخبار',
  },
  en: {
    meta: {
      title: 'News',
      description:
        'The latest from Ard Al-Sindyan for Environmental Development: projects, field sessions and publications.',
    },
    eyebrow: 'News',
    title: 'From Ard Al-Sindyan',
    description: 'The latest on our projects, field sessions and publications.',
    more: 'More news',
  },
} satisfies Localized<{
  meta: { title: string; description: string }
  eyebrow: string
  title: string
  description: string
  more: string
}>

const heroPhoto = fieldPhoto('aqaba', 12)

export function NewsPage() {
  const t = useCopy(content)
  usePageMeta({ ...t.meta, path: '/news', image: socialImage })

  const [lead, ...rest] = newsArticles

  return (
    <>
      <PageHero picture={heroPhoto} eyebrow={t.eyebrow} title={t.title}>
        <Text variant="lead" tone="inverse-muted" className="max-w-2xl">
          {t.description}
        </Text>
      </PageHero>

      <Container className="grid gap-14 py-16 lg:py-24">
        {lead && <NewsCard article={lead} featured headingLevel="h2" />}

        {rest.length > 0 && (
          <section aria-labelledby="more-news" className="grid gap-8">
            <h2 id="more-news" className="text-title font-bold text-emphasis">
              {t.more}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((article) => (
                <NewsCard key={article.slug} article={article} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </>
  )
}
