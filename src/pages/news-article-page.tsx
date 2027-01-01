import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router'

import {
  categoryLabels,
  galleryRegion,
  getNewsArticle,
  isNewsSlug,
  NewsCard,
  NewsDate,
  newsArticles,
  type NewsArticle,
} from '@/features/news'
import { env } from '@/shared/config/env'
import { site } from '@/shared/config/site'
import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { JsonLd, usePageMeta } from '@/shared/seo'
import { Button, Container, Eyebrow, ResponsiveImage, Text } from '@/shared/ui'

import { NotFoundPage } from './not-found-page'

const content = {
  ar: {
    back: 'كل الأخبار',
    gallery: 'صور من الميدان',
    photo: (alt: string, i: number, n: number) => `${alt}، صورة ${i} من ${n}`,
    more: 'أخبار أخرى',
  },
  en: {
    back: 'All news',
    gallery: 'From the field',
    photo: (alt: string, i: number, n: number) => `${alt}, photo ${i} of ${n}`,
    more: 'More news',
  },
} satisfies Localized<{
  back: string
  gallery: string
  photo: (alt: string, index: number, count: number) => string
  more: string
}>

/** Photos shown in an article's gallery. */
const GALLERY_COUNT = 6
/** Other articles suggested under the article. */
const MORE_COUNT = 3

/** /news/:slug: unknown slugs render the 404 page. */
export function NewsArticlePage() {
  const { slug } = useParams()
  if (!isNewsSlug(slug)) return <NotFoundPage />
  return <Article article={getNewsArticle(slug)} />
}

function Article({ article }: { article: NewsArticle }) {
  const t = useCopy(content)
  const copy = useCopy(article.copy)
  const categories = useCopy(categoryLabels)
  const { locale, to } = useLocale()
  const path = `/news/${article.slug}`
  usePageMeta({ title: copy.title, description: copy.summary, path, image: article.cover.img.src })

  const region = galleryRegion(article)
  const regionCopy = region?.copy[locale]
  const photos = region?.photos.slice(0, GALLERY_COUNT) ?? []
  const others = newsArticles.filter((a) => a.slug !== article.slug).slice(0, MORE_COUNT)
  const forward = <ArrowLeft aria-hidden data-directional />

  return (
    <>
      <JsonLd
        data={{
          '@type': 'NewsArticle',
          headline: copy.title,
          description: copy.summary,
          image: `${env.siteUrl}${article.cover.img.src}`,
          url: `${env.siteUrl}${to(path)}`,
          inLanguage: locale,
          ...(article.date && { datePublished: article.date }),
          publisher: { '@type': 'NGO', name: site.legalName[locale] },
        }}
      />

      <article>
        <header className="bg-muted pt-12 pb-28 lg:pt-16 lg:pb-36">
          <Container className="grid max-w-4xl justify-items-start gap-6">
            <Link
              to={to('/news')}
              className="flex w-fit items-center gap-2 text-label text-muted-foreground hover:text-foreground [&_svg]:size-4 [&_svg[data-directional]]:ltr:-scale-x-100"
            >
              <ArrowRight aria-hidden data-directional />
              {t.back}
            </Link>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <Eyebrow tone="spark">{categories[article.category]}</Eyebrow>
              <NewsDate date={article.date} className="text-caption text-muted-foreground" />
            </div>
            <Text id="page-title" variant="heading" tone="emphasis" as="h1">
              {copy.title}
            </Text>
            <Text variant="lead" tone="muted">
              {copy.summary}
            </Text>
          </Container>
        </header>

        <Container className="-mt-20 grid max-w-5xl gap-12 pb-16 lg:-mt-28 lg:pb-24">
          <ResponsiveImage
            picture={article.cover}
            alt={copy.coverAlt}
            sizes="(min-width: 1024px) 64rem, 100vw"
            priority
            pictureClassName="block aspect-[16/9] overflow-hidden rounded-3xl shadow-lg"
          />

          <div className="mx-auto grid w-full max-w-3xl justify-items-start gap-6">
            {copy.body.map((paragraph) => (
              <p key={paragraph} className="text-lead text-foreground">
                {paragraph}
              </p>
            ))}
            {(article.externalLinks || article.link) && (
              <div className="mt-2 flex flex-wrap gap-3">
                {article.externalLinks?.map(({ url, label }, index) => (
                  <Button key={url} asChild size="lg" variant={index === 0 ? undefined : 'outline'}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {label[locale]}
                      <ExternalLink aria-hidden />
                    </a>
                  </Button>
                ))}
                {article.link && (
                  <Button asChild size="lg" variant={article.externalLinks ? 'outline' : undefined}>
                    <Link to={to(article.link.path)}>
                      {article.link.label[locale]}
                      {forward}
                    </Link>
                  </Button>
                )}
              </div>
            )}
          </div>

          {region && regionCopy && photos.length > 0 && (
            <section aria-labelledby="gallery-title" className="grid gap-6">
              <h2 id="gallery-title" className="text-title font-bold text-emphasis">
                {t.gallery}
              </h2>
              <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                {photos.map((photo, index) => (
                  <li key={photo.img.src}>
                    <ResponsiveImage
                      picture={photo}
                      alt={t.photo(regionCopy.photoAlt, index + 1, photos.length)}
                      sizes="(min-width: 1024px) 21rem, 50vw"
                      pictureClassName="block aspect-[4/3] overflow-hidden rounded-2xl"
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </Container>
      </article>

      {others.length > 0 && (
        <section aria-labelledby="more-news" className="border-t border-border py-16 lg:py-24">
          <Container className="grid gap-8">
            <h2 id="more-news" className="text-title font-bold text-emphasis">
              {t.more}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((other) => (
                <NewsCard key={other.slug} article={other} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  )
}
