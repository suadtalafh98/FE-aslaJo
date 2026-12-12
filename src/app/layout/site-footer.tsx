import { Link } from 'react-router'

import { site } from '@/shared/config/site'
import { useCopy, useLocale } from '@/shared/i18n'
import { BrandMark, ContactDetails, Container, SocialLinks } from '@/shared/ui'

import { layoutContent, navItems } from './content'

function FooterHeading({ children }: { children: string }) {
  return <h2 className="text-eyebrow text-deep-accent uppercase">{children}</h2>
}

export function SiteFooter() {
  const t = useCopy(layoutContent)
  const { locale, to } = useLocale()

  return (
    <footer className="bg-deep text-deep-foreground">
      <Container className="grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr_1fr] lg:py-20">
        <div className="grid content-start gap-4">
          <p className="flex items-center gap-3 text-title font-bold">
            <BrandMark />
            {site.shortName[locale]}
          </p>
          <p className="max-w-sm text-deep-muted-foreground">{t.footer.about}</p>
          <p className="text-label text-deep-accent">{t.footer.motto}</p>
        </div>

        <nav aria-label={t.footerNav} className="grid content-start gap-4">
          <FooterHeading>{t.footer.explore}</FooterHeading>
          <ul className="grid gap-2">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  to={to(item.path)}
                  className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-4"
                >
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid content-start gap-4">
          <FooterHeading>{t.footer.follow}</FooterHeading>
          <SocialLinks newTabLabel={t.newTab} />
        </div>

        <div className="grid content-start gap-4">
          <FooterHeading>{t.footer.contact}</FooterHeading>
          <ContactDetails newTabLabel={t.newTab} className="text-deep-muted-foreground" />
        </div>
      </Container>

      <Container className="flex flex-wrap items-center justify-between gap-4 border-t border-deep-foreground/15 py-6 text-caption text-deep-muted-foreground">
        <p>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{' '}
          {site.legalName[locale]}. {t.footer.rights}
        </p>
        <p lang="en" className="tracking-[0.2em]">
          {site.tagline}
        </p>
      </Container>
    </footer>
  )
}
