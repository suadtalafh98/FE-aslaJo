import { ArrowLeft } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { Link } from 'react-router'

import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { Eyebrow } from '@/shared/ui'

const content = {
  ar: { eyebrow: 'مشروع', cta: 'استكشف المشروع' },
  en: { eyebrow: 'Project', cta: 'Explore the project' },
} satisfies Localized<{ eyebrow: string; cta: string }>

/**
 * Feature card linking to a project's page. The whole card is clickable through the
 * stretched link, which screen readers announce together with the project name.
 */
export function ProjectCard({
  path,
  name,
  nameLang,
  tagline,
  media,
  children,
}: {
  /** Locale-neutral path of the project's page. */
  path: string
  name: string
  /** Set when the name is not in the page's language. */
  nameLang?: string
  tagline: string
  /** The photo; it should fill its grid cell. */
  media: ReactNode
  children: ReactNode
}) {
  const t = useCopy(content)
  const { to } = useLocale()
  const titleId = useId()
  const linkId = useId()

  return (
    <article
      aria-labelledby={titleId}
      className="group relative isolate grid overflow-hidden rounded-3xl bg-deep text-deep-foreground md:grid-cols-[1.1fr_1fr]"
    >
      {media}
      <div className="grid content-center justify-items-start gap-5 p-8 lg:p-12">
        <Eyebrow tone="inverse">{t.eyebrow}</Eyebrow>
        <h2 id={titleId} className="text-heading">
          <span lang={nameLang} className="block">
            {name}
          </span>
          <span className="block text-title text-deep-muted-foreground">{tagline}</span>
        </h2>
        <div className="grid gap-2 text-start">{children}</div>
        <Link
          id={linkId}
          aria-labelledby={`${linkId} ${titleId}`}
          to={to(path)}
          className="inline-flex items-center gap-2 font-medium underline-offset-8 after:absolute after:inset-0 hover:underline [&_svg]:size-5 [&_svg[data-directional]]:ltr:-scale-x-100"
        >
          {t.cta}
          <ArrowLeft aria-hidden data-directional />
        </Link>
      </div>
    </article>
  )
}
