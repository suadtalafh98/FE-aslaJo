import { Link } from 'react-router'

import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { usePageMeta } from '@/shared/seo'
import { Button, Container, LeafOutline, Text } from '@/shared/ui'

const content = {
  ar: {
    title: 'الصفحة غير موجودة',
    body: 'يبدو أن هذا الغصن لم ينمُ بعد. ربما نُقلت الصفحة أو أن الرابط غير صحيح.',
    home: 'العودة إلى الرئيسية',
  },
  en: {
    title: 'Page not found',
    body: "This branch hasn't grown yet. The page may have moved, or the link may be wrong.",
    home: 'Back to home',
  },
} satisfies Localized<{ title: string; body: string; home: string }>

export function NotFoundPage() {
  const t = useCopy(content)
  const { to } = useLocale()
  usePageMeta({ title: t.title, description: t.body, path: '/404', noindex: true })

  return (
    <Container className="grid justify-items-center gap-6 py-28 text-center">
      <LeafOutline className="h-24 text-border-strong/60" />
      <Text variant="display" tone="emphasis" as="p" aria-hidden>
        404
      </Text>
      <Text variant="heading" tone="emphasis" as="h1">
        {t.title}
      </Text>
      <Text variant="lead" tone="muted" className="max-w-md">
        {t.body}
      </Text>
      <Button asChild size="lg">
        <Link to={to('/')}>{t.home}</Link>
      </Button>
    </Container>
  )
}
