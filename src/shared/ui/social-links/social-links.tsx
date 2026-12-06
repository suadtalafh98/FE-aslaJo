import { ArrowUpRight } from 'lucide-react'
import type { ComponentProps } from 'react'

import { site } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'

function FacebookIcon(props: ComponentProps<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M14 8.5V6.8c0-.8.5-1.3 1.3-1.3H17V2.2C16.6 2.1 15.4 2 14 2c-2.9 0-4.6 1.7-4.6 4.8v1.7H6.5v3.6h2.9V22H14v-9.9h2.9l.5-3.6H14Z" />
    </svg>
  )
}

function InstagramIcon(props: ComponentProps<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

/** "@handle" from a profile URL such as https://www.instagram.com/handle/. */
function handleOf(href: string) {
  const path = new URL(href).pathname.split('/').find(Boolean)
  return path ? `@${path}` : href
}

const networks = [
  { name: 'Facebook', href: site.social.facebook, Icon: FacebookIcon },
  { name: 'Instagram', href: site.social.instagram, Icon: InstagramIcon },
] as const

export interface SocialLinksProps {
  /**
   * `pill`: outlined buttons. `plain`: text links (footer).
   * `rows`: full-width rows with icon, name, @handle and an arrow (contact page).
   */
  variant?: 'pill' | 'plain' | 'rows'
  /** Screen-reader hint appended to each link, e.g. "(opens in a new tab)". */
  newTabLabel: string
  className?: string
}

/** Links to the association's social profiles. External, so they open in a new tab safely. */
export function SocialLinks({ variant = 'plain', newTabLabel, className }: SocialLinksProps) {
  if (variant === 'rows') {
    return (
      <ul className={cn('grid border-t border-border', className)}>
        {networks.map(({ name, href, Icon }) => (
          <li key={name} className="border-b border-border">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 py-7 transition-colors duration-(--duration-normal) hover:bg-muted/60 sm:gap-6 sm:px-4"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-border-strong/30 text-emphasis transition-colors duration-(--duration-normal) group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-6" />
              </span>
              <span className="grid min-w-0 flex-1 gap-1">
                <span lang="en" className="text-title font-bold text-emphasis">
                  {name}
                </span>
                <span
                  lang="en"
                  dir="ltr"
                  className="truncate text-start text-label text-muted-foreground"
                >
                  {handleOf(href)}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-6 shrink-0 text-emphasis transition-transform duration-(--duration-normal) group-hover:translate-x-1 group-hover:-translate-y-1"
              />
              <span className="sr-only">{newTabLabel}</span>
            </a>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className={cn('flex flex-wrap gap-3', variant === 'plain' && 'flex-col gap-2', className)}>
      {networks.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex min-h-11 items-center gap-2.5 transition-colors duration-(--duration-fast)',
              variant === 'pill'
                ? 'rounded-full border border-border-strong/50 px-5 text-label hover:border-border-strong hover:bg-muted'
                : 'hover:underline hover:underline-offset-4',
            )}
          >
            <Icon className="size-4 shrink-0" />
            <span lang="en">{name}</span>
            <span className="sr-only">{newTabLabel}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
