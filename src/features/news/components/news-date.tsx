import { useLocale } from '@/shared/i18n'

/** Publication date in the page's language, or nothing when the article has no date yet. */
export function NewsDate({ date, className }: { date?: string; className?: string }) {
  const { locale } = useLocale()
  if (!date) return null

  // Noon UTC, so the formatted day never shifts with the reader's time zone.
  const formatted = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-JO' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T12:00:00Z`))

  return (
    <time dateTime={date} className={className}>
      {formatted}
    </time>
  )
}
