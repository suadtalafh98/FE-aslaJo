import { isRouteErrorResponse, useLocation, useRouteError } from 'react-router'

import { getLocaleFromPath, localizePath, type Localized } from '@/shared/i18n'
import { Button, Container, Text } from '@/shared/ui'

const content = {
  ar: {
    title: 'حدث خطأ ما',
    body: 'تعذّر عرض هذه الصفحة. يرجى إعادة المحاولة.',
    reload: 'إعادة التحميل',
    home: 'العودة إلى الرئيسية',
  },
  en: {
    title: 'Something went wrong',
    body: "We couldn't show this page. Please try again.",
    reload: 'Reload',
    home: 'Back to home',
  },
} satisfies Localized<{ title: string; body: string; reload: string; home: string }>

/**
 * Route-level error boundary: a crash in one page never blanks the whole site.
 * Uses plain <a> links and useLocation only — it must work even if the layout failed.
 */
export function ErrorPage() {
  const error = useRouteError()
  const { pathname } = useLocation()
  const locale = getLocaleFromPath(pathname)
  const t = content[locale]

  if (import.meta.env.DEV) console.error(error)
  const status = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : null

  return (
    <Container
      role="alert"
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className="grid justify-items-center gap-4 py-28 text-center"
    >
      <Text variant="heading" tone="emphasis" as="h1">
        {t.title}
      </Text>
      <Text tone="muted">{status ?? t.body}</Text>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="outline" onClick={() => window.location.reload()}>
          {t.reload}
        </Button>
        <Button asChild>
          <a href={localizePath('/', locale)}>{t.home}</a>
        </Button>
      </div>
    </Container>
  )
}
