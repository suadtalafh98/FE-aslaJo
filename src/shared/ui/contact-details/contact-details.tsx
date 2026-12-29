import { ArrowUpRight, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'

import { site } from '@/shared/config/site'
import { useLocale, type Localized } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'

interface ChannelCopy {
  /** Names the channel in the compact list. */
  label: string
  /** Card copy: invitation above the value, note below it, and the action. */
  invite: string
  note: string
  action: string
}

const copy = {
  ar: {
    email: {
      label: 'البريد الإلكتروني',
      invite: 'راسلنا',
      note: 'للاستفسارات والأفكار وفرص التعاون',
      action: 'أرسل بريداً إلكترونياً',
    },
    phone: {
      label: 'الهاتف',
      invite: 'تحدث معنا',
      note: 'نسعد بسماع صوتك والإجابة عن أسئلتك',
      action: 'اتصل بنا',
    },
    address: {
      label: 'العنوان',
      invite: 'زرنا',
      note: 'الأردن',
      action: 'احصل على الاتجاهات',
    },
  },
  en: {
    email: {
      label: 'Email',
      invite: 'Write to us',
      note: 'For questions, ideas and partnerships',
      action: 'Send an email',
    },
    phone: {
      label: 'Phone',
      invite: 'Talk to us',
      note: "We're happy to hear from you and answer your questions",
      action: 'Give us a call',
    },
    address: {
      label: 'Address',
      invite: 'Visit us',
      note: 'Jordan',
      action: 'Get directions',
    },
  },
} satisfies Localized<Record<'email' | 'phone' | 'address', ChannelCopy>>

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
  /** `cards`: one card per channel (contact page). `plain`: compact list (footer). */
  variant?: 'cards' | 'plain'
  /** Screen-reader hint for links that open in a new tab, e.g. "(opens in a new tab)". */
  newTabLabel: string
  className?: string
}

/** The association's email, phone and address, each as a link (mail, call, map). */
export function ContactDetails({ variant = 'plain', newTabLabel, className }: ContactDetailsProps) {
  const { locale } = useLocale()
  const t = copy[locale]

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
              <span className="sr-only">{t[key].label}: </span>
              <span dir={ltr ? 'ltr' : undefined}>{value}</span>
              {external && <span className="sr-only">{newTabLabel}</span>}
            </a>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className={cn('grid gap-4 md:grid-cols-3 lg:gap-5', className)}>
      {channels.map(({ key, icon: Icon, href, value, ltr, external }) => (
        <li key={key}>
          <a
            href={href}
            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            className="group flex h-full flex-col rounded-lg border border-border bg-surface p-6 text-surface-foreground transition-[translate,border-color,box-shadow] duration-(--duration-normal) hover:-translate-y-1 hover:border-border-strong hover:shadow-md lg:p-7"
          >
            <span className="mb-6 flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-full bg-muted text-emphasis transition-colors duration-(--duration-normal) group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon aria-hidden strokeWidth={1.5} className="size-6" />
              </span>
              <ArrowUpRight aria-hidden className="size-5 text-muted-foreground rtl:-scale-x-100" />
            </span>
            <span className="mb-1 text-label text-muted-foreground">{t[key].invite}</span>
            <h3 className="mb-2 text-lead font-bold wrap-anywhere text-emphasis">
              {ltr ? <bdi dir="ltr">{value}</bdi> : value}
            </h3>
            <span className="mb-6 text-caption text-muted-foreground">
              {t[key].note}
              {key === 'address' && (
                <>
                  {' · '}
                  <bdi dir="ltr">{site.address.plusCode}</bdi>
                </>
              )}
            </span>
            <span className="mt-auto border-t border-border pt-4 text-label text-emphasis group-hover:underline group-hover:underline-offset-4">
              {t[key].action}
            </span>
            {external && <span className="sr-only">{newTabLabel}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}
