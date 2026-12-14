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

  const items: { key: LogoKey; role: string }[] = [
    { key: 'asla', role: t.implementer },
    { key: 'annaLindh', role: t.supporters },
    { key: 'eu', role: t.supporters },
  ]

  return (
    <ul className={cn('grid gap-4 sm:grid-cols-3', className)}>
      {items.map(({ key, role }) => {
        const logo = partnerLogos[key]
        return (
          <li
            key={key}
            className="grid justify-items-center gap-4 rounded-3xl border border-border bg-surface p-6 text-center"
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
            <span className="text-caption text-muted-foreground">{role}</span>
          </li>
        )
      })}
    </ul>
  )
}
