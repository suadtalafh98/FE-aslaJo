import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

import { useCopy, useLocale } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { Eyebrow, ResponsiveImage } from '@/shared/ui'

import { categoryLabels, type NewsArticle } from '../model/articles'
import { NewsDate } from './news-date'

interface NewsCardProps {
  article: NewsArticle
  /** The lead story: wider, with the photo beside the text on large screens. */
  featured?: boolean
  headingLevel?: 'h2' | 'h3'
  className?: string
}

/**
 * Teaser for one article. The whole card is one link (the title's), stretched over the
 * card with an ::after overlay, so screen readers hear a single, well-named link.
 */
export function NewsCard({
  article,
  featured = false,
  headingLevel: Heading = 'h3',
  className,
}: NewsCardProps) {
  const copy = useCopy(article.copy)
  const categories = useCopy(categoryLabels)
  const { to } = useLocale()

  return (
    <article
      className={cn(
        'group relative grid overflow-hidden rounded-3xl border border-border bg-surface transition-shadow duration-(--duration-normal) hover:shadow-md',
        featured && 'lg:grid-cols-[1.3fr_1fr]',
        className,
      )}
    >
      <ResponsiveImage
        picture={article.cover}
        alt={copy.coverAlt}
        sizes={featured ? '(min-width: 1024px) 45rem, 100vw' : '(min-width: 1024px) 24rem, 100vw'}
        pictureClassName={cn(
          'block overflow-hidden',
          featured ? 'aspect-[3/2] lg:aspect-auto lg:h-full' : 'aspect-[3/2]',
        )}
        className="transition-transform duration-(--duration-slow) ease-(--ease-emphasized) group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <div className={cn('grid content-start gap-4 p-6', featured && 'lg:content-center lg:p-10')}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Eyebrow tone="spark">{categories[article.category]}</Eyebrow>
          <NewsDate date={article.date} className="text-caption text-muted-foreground" />
        </div>
        <Heading
          className={cn('font-bold text-emphasis', featured ? 'text-subheading' : 'text-title')}
        >
          <Link
            to={to(`/news/${article.slug}`)}
            className="group-has-[:focus-visible]:underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {copy.title}
          </Link>
        </Heading>
        <p className="text-muted-foreground">{copy.summary}</p>
        <span
          aria-hidden
          className="flex items-center gap-2 text-label font-bold text-primary [&_svg]:size-4 [&_svg[data-directional]]:ltr:-scale-x-100"
        >
          <ArrowLeft data-directional />
        </span>
      </div>
    </article>
  )
}
