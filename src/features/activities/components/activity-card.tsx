import { Link } from 'react-router'

import { useCopy } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { ResponsiveImage } from '@/shared/ui'

import { categoryLabels, type Activity } from '../model/activities'

export interface ActivityCardProps {
  activity: Activity
  /** Rendered width hint for the image, e.g. "(min-width: 1024px) 50vw, 100vw". */
  sizes: string
  /** Larger title and the summary are shown. */
  featured?: boolean
  /** Hide the summary on small cards (the home gallery). */
  showSummary?: boolean
  /** Make the whole card a link (stretched-link pattern keeps one accessible name). */
  href?: string
  headingLevel?: 'h2' | 'h3'
  className?: string
}

/** Photo card with the category, title and summary over a dark scrim. */
export function ActivityCard({
  activity,
  sizes,
  featured = false,
  showSummary = true,
  href,
  headingLevel: Heading = 'h3',
  className,
}: ActivityCardProps) {
  const copy = useCopy(activity.copy)
  const category = useCopy(categoryLabels)[activity.category]

  return (
    <article
      className={cn(
        'group relative isolate flex min-h-72 overflow-hidden bg-deep text-deep-foreground',
        'focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-ring',
        className,
      )}
    >
      <ResponsiveImage
        picture={activity.image}
        alt={copy.imageAlt}
        sizes={sizes}
        pictureClassName="absolute inset-0 -z-10"
        className="transition-transform duration-(--duration-slow) ease-(--ease-emphasized) group-hover:scale-105"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-deep via-deep/55 to-deep/0"
      />

      <div className="mt-auto grid gap-2 p-6 sm:p-8">
        <p className="text-eyebrow text-deep-accent uppercase">{category}</p>
        <Heading className={cn('font-bold', featured ? 'text-subheading' : 'text-title')}>
          {href ? (
            <Link
              to={href}
              className="outline-none after:absolute after:inset-0 after:content-['']"
            >
              {copy.title}
            </Link>
          ) : (
            copy.title
          )}
        </Heading>
        {showSummary && (
          <p
            className={cn(
              'max-w-prose text-deep-muted-foreground',
              featured ? 'text-lead' : 'text-body',
            )}
          >
            {copy.summary}
          </p>
        )}
      </div>
    </article>
  )
}
