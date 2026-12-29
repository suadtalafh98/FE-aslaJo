import { ArrowUpRight } from 'lucide-react'
import type { ComponentProps } from 'react'

import { site } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'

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

function FacebookIcon(props: ComponentProps<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
    </svg>
  )
}

const networks = [
  {
    name: 'Instagram',
    href: site.social.instagram,
    Icon: InstagramIcon,
  },
  {
    name: 'Facebook',
    href: site.social.facebook,
    Icon: FacebookIcon,
  },
] as const

export interface SocialLinksProps {
  /**
   * `pill`: outlined buttons. `plain`: text links (footer).
   * `buttons`: light boxes with icon, name and an arrow (contact page).
   */
  variant?: 'pill' | 'plain' | 'buttons'
  /** Screen-reader hint appended to each link, e.g. "(opens in a new tab)". */
  newTabLabel: string
  className?: string
}

/** Links to the association's social profiles. External, so they open in a new tab safely. */
export function SocialLinks({ variant = 'plain', newTabLabel, className }: SocialLinksProps) {
  if (variant === 'buttons') {
    return (
      <ul className={cn('flex flex-wrap gap-3', className)}>
        {networks.map(({ name, href, Icon }) => (
          <li key={name} className="grow sm:grow-0">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-3 rounded-md border border-border bg-background px-4 text-label text-foreground transition-colors duration-(--duration-normal) hover:border-border-strong"
            >
              <Icon className="size-5 shrink-0" />
              <span lang="en">{name}</span>
              <ArrowUpRight aria-hidden className="size-4 shrink-0 rtl:-scale-x-100" />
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
