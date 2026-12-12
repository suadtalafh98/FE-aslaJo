import { useCopy } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'

import { partnerLogos, projectContent } from '../model/project'

type LogoKey = keyof typeof partnerLogos

/**
 * Implementer and funder logos, as shown on the project's slides. Logos keep their own
 * colours on white tiles (two of the files have a white background) and are never recoloured,
 * as the funders' visibility rules require.
 */
export function PartnerLogos({ className }: { className?: string }) {
  const t = useCopy(projectContent).partners

  const groups: { label: string; logos: LogoKey[] }[] = [
    { label: t.implementer, logos: ['asla'] },
    { label: t.supporters, logos: ['annaLindh', 'eu'] },
  ]

  return (
    <div className={cn('grid gap-10 sm:grid-cols-[auto_1fr] sm:gap-16', className)}>
      {groups.map((group) => (
        <figure key={group.label} className="grid content-start gap-4">
          <figcaption className="text-label font-bold text-muted-foreground">
            {group.label}
          </figcaption>
          <ul className="flex flex-wrap gap-4">
            {group.logos.map((key) => {
              const logo = partnerLogos[key]
              return (
                <li
                  key={key}
                  className="flex h-28 items-center justify-center rounded-2xl border border-border bg-surface px-6"
                >
                  <img
                    src={logo.src}
                    width={logo.width}
                    height={logo.height}
                    alt={t.logos[key]}
                    loading="lazy"
                    decoding="async"
                    className="h-20 w-auto object-contain"
                  />
                </li>
              )
            })}
          </ul>
        </figure>
      ))}
    </div>
  )
}
