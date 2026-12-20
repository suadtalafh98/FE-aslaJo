import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { Eyebrow, ResponsiveImage } from '@/shared/ui'

import { projectContent, projectPhotos } from '../model/project'

const content = {
  ar: { eyebrow: 'مشروع', cta: 'استكشف المشروع' },
  en: { eyebrow: 'Project', cta: 'Explore the project' },
} satisfies Localized<{ eyebrow: string; cta: string }>

/**
 * Feature card linking to the AdaptLab Youth page. The whole card is clickable through the
 * stretched link, while the link text alone is what screen readers announce.
 */
export function ProjectCard({ className }: { className?: string }) {
  const t = useCopy(content)
  const p = useCopy(projectContent)
  const { to } = useLocale()

  return (
    <article
      aria-labelledby="project-card-title"
      className={cn(
        'group relative isolate grid overflow-hidden rounded-3xl bg-deep text-deep-foreground md:grid-cols-[1.1fr_1fr]',
        className,
      )}
    >
      <ResponsiveImage
        picture={projectPhotos.hero}
        alt=""
        sizes="(min-width: 768px) 55vw, 100vw"
        pictureClassName="block aspect-[3/2] overflow-hidden md:aspect-auto md:h-full"
        className="transition-transform duration-(--duration-slow) ease-(--ease-standard) motion-safe:group-hover:scale-105"
      />
      <div className="grid content-center justify-items-start gap-5 p-8 lg:p-12">
        <Eyebrow tone="inverse">{t.eyebrow}</Eyebrow>
        <h2 id="project-card-title" className="text-heading">
          <span lang="en" className="block">
            {p.name}
          </span>
          <span className="block text-title text-deep-muted-foreground">{p.tagline}</span>
        </h2>
        <div className="grid gap-2 text-start">
          <h3 className="text-body font-bold">{p.why.title}</h3>
          <p className="text-deep-muted-foreground">{p.why.conclusion}</p>
        </div>
        <Link
          to={to('/activities/adaptlab-youth')}
          className="inline-flex items-center gap-2 font-medium underline-offset-8 after:absolute after:inset-0 hover:underline [&_svg]:size-5 [&_svg[data-directional]]:ltr:-scale-x-100"
        >
          {t.cta}
          <ArrowLeft aria-hidden data-directional />
        </Link>
      </div>
    </article>
  )
}
