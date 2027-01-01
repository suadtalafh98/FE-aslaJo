import { ArrowLeft } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { Link } from 'react-router'

import { useCopy, useLocale, type Localized } from '@/shared/i18n'

const content = {
  ar: { cta: 'استكشف المشروع' },
  en: { cta: 'Explore the project' },
} satisfies Localized<{ cta: string }>

/** Size of a card's photo: beside the text on tablets, above it otherwise. */
export const projectCardMedia = 'aspect-[3/2] sm:aspect-auto sm:h-full lg:aspect-[3/2] lg:h-auto'

/**
 * Compact card linking to a project's page. The whole card is clickable through the
 * stretched link, which screen readers announce together with the project name.
 */
export function ProjectCard({
  path,
  name,
  nameLang,
  tagline,
  media,
}: {
  /** Locale-neutral path of the project's page. */
  path: string
  name: string
  /** Set when the name is not in the page's language. */
  nameLang?: string
  tagline: string
  /** The photo, sized with `projectCardMedia`. */
  media: ReactNode
}) {
  const t = useCopy(content)
  const { to } = useLocale()
  const titleId = useId()
  const linkId = useId()

  return (
    <article
      aria-labelledby={titleId}
      className="group relative isolate grid overflow-hidden rounded-2xl border border-border bg-surface transition-shadow duration-(--duration-slow) focus-within:shadow-lg hover:shadow-lg sm:grid-cols-[2fr_3fr] lg:grid-cols-1 lg:grid-rows-[auto_1fr]"
    >
      {media}
      <div className="flex flex-col items-start gap-3 p-6">
        <h2 id={titleId} className="text-title font-bold text-balance">
          <span lang={nameLang}>{name}</span>
        </h2>
        <p className="text-start text-muted-foreground">{tagline}</p>
        <Link
          id={linkId}
          aria-labelledby={`${linkId} ${titleId}`}
          to={to(path)}
          className="mt-auto inline-flex items-center gap-2 pt-3 text-label text-emphasis underline-offset-8 after:absolute after:inset-0 hover:underline [&_svg]:size-4 [&_svg[data-directional]]:ltr:-scale-x-100"
        >
          {t.cta}
          <ArrowLeft aria-hidden data-directional />
        </Link>
      </div>
    </article>
  )
}
