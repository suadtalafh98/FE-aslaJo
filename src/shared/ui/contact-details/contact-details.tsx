import { ArrowUpRight, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'

import { site } from '@/shared/config/site'
import { useLocale, type Localized } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'

const labels = {
  ar: { email: 'البريد الإلكتروني', phone: 'الهاتف', address: 'العنوان', map: 'افتح في الخريطة' },
  en: { email: 'Email', phone: 'Phone', address: 'Address', map: 'Open in Maps' },
} satisfies Localized<Record<'email' | 'phone' | 'address' | 'map', string>>

interface Channel {
  key: 'email' | 'phone' | 'address'
  icon: LucideIcon
  href: string
  value: string
  /** Shown left-to-right in both languages (addresses, numbers). */
  ltr?: boolean
  external?: boolean
}

export interface ContactDetailsProps {
  /** `rows`: large full-width rows (contact page). `plain`: compact list (footer). */
  variant?: 'rows' | 'plain'
  /** Screen-reader hint for links that open in a new tab, e.g. "(opens in a new tab)". */
  newTabLabel: string
  className?: string
}

/** The association's email, phone and address, each as a link (mail, call, map). */
export function ContactDetails({ variant = 'plain', newTabLabel, className }: ContactDetailsProps) {
  const { locale } = useLocale()
  const t = labels[locale]

  const channels: Channel[] = [
    { key: 'email', icon: Mail, href: `mailto:${site.email}`, value: site.email, ltr: true },
    { key: 'phone', icon: Phone, href: site.phone.href, value: site.phone.display, ltr: true },
    {
      key: 'address',
      icon: MapPin,
      href: site.address.mapUrl,
      value: site.address.street[locale],
      external: true,
    },
  ]

  if (variant === 'plain') {
    return (
      <ul className={cn('grid gap-3', className)}>
        {channels.map(({ key, icon: Icon, href, value, ltr, external }) => (
          <li key={key}>
            <a
              href={href}
              {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              className="inline-flex min-h-11 items-start gap-3 py-1 hover:underline hover:underline-offset-4"
            >
              <Icon aria-hidden className="mt-1 size-4 shrink-0" />
              <span className="sr-only">{t[key]}: </span>
              <span dir={ltr ? 'ltr' : undefined}>{value}</span>
              {external && <span className="sr-only">{newTabLabel}</span>}
            </a>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className={cn('grid border-t border-border', className)}>
      {channels.map(({ key, icon: Icon, href, value, ltr, external }) => (
        <li key={key} className="border-b border-border">
          <a
            href={href}
            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            className="group flex items-center gap-5 py-6 transition-colors duration-(--duration-normal) hover:bg-muted/60 sm:gap-6 sm:px-4"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-border-strong/30 text-emphasis transition-colors duration-(--duration-normal) group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon aria-hidden className="size-6" />
            </span>
            <span className="grid min-w-0 flex-1 gap-1">
              <span className="text-label text-muted-foreground">{t[key]}</span>
              <span
                dir={ltr ? 'ltr' : undefined}
                className="truncate text-start text-title font-bold text-emphasis"
              >
                {value}
              </span>
              {key === 'address' && (
                <span className="text-caption text-muted-foreground">
                  <span dir="ltr">{site.address.plusCode}</span> · {t.map}
                </span>
              )}
            </span>
            <ArrowUpRight
              aria-hidden
              className="size-6 shrink-0 text-emphasis transition-transform duration-(--duration-normal) group-hover:translate-x-1 group-hover:-translate-y-1"
            />
            {external && <span className="sr-only">{newTabLabel}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}
