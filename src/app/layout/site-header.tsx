import { Menu, X } from 'lucide-react'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { site } from '@/shared/config/site'
import { localeMeta, switchLocalePath, useCopy, useLocale } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { BrandMark, Container, Icon } from '@/shared/ui'

import { layoutContent, navItems } from './content'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'relative inline-flex min-h-11 items-center px-1 text-label text-foreground/80 transition-colors hover:text-foreground',
    // Active page: a small dot under the label (aria-current="page" is set by NavLink).
    isActive &&
      'text-foreground after:absolute after:bottom-1 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-current',
  )

function LanguageSwitch({ className }: { className?: string }) {
  const { pathname, search } = useLocation()
  const { locale } = useLocale()
  const t = useCopy(layoutContent)
  const target = locale === 'ar' ? 'en' : 'ar'

  return (
    <Link
      to={`${switchLocalePath(pathname, target)}${search}`}
      hrefLang={target}
      lang={target}
      className={cn(
        'inline-flex min-h-11 min-w-14 items-center justify-center rounded-full border border-border-strong/60 px-4 text-label font-semibold transition-colors hover:bg-muted',
        className,
      )}
    >
      {/* The visible label stays part of the accessible name (WCAG 2.5.3 Label in Name). */}
      {target === 'en' ? 'EN' : localeMeta.ar.label}
      <span className="sr-only"> — {t.switchLanguage}</span>
    </Link>
  )
}

/** Sticky site header: brand, main navigation, language switch and a mobile menu. */
export function SiteHeader() {
  const t = useCopy(layoutContent)
  const { locale, to } = useLocale()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)

  const closeMenu = (returnFocus = false) => {
    setOpen(false)
    if (returnFocus) toggleRef.current?.focus()
  }

  const onMenuKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') closeMenu(true)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link to={to('/')} className="flex items-center gap-3 rounded-sm">
          <BrandMark className="text-foreground" />
          <span className="grid leading-tight">
            <span className="text-title font-bold">{site.shortName[locale]}</span>
            <span
              lang="en"
              aria-hidden
              className="text-[0.625rem] tracking-[0.2em] text-muted-foreground"
            >
              {site.tagline}
            </span>
            <span className="sr-only">{t.homeLink}</span>
          </span>
        </Link>

        <nav aria-label={t.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.key}>
                <NavLink to={to(item.path)} end={item.path === '/'} className={navLinkClass}>
                  {t.nav[item.key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-full hover:bg-muted md:hidden"
          >
            <Icon icon={open ? X : Menu} />
            <span className="sr-only">{open ? t.closeMenu : t.menu}</span>
          </button>
        </div>
      </Container>

      {/* Mobile menu: a disclosure (not a modal), closed with the button, a link or Escape. */}
      <nav
        id={menuId}
        aria-label={t.mainNav}
        hidden={!open}
        onKeyDown={onMenuKeyDown}
        className="border-t border-border bg-background md:hidden"
      >
        <Container as="div">
          <ul className="grid py-4">
            {navItems.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={to(item.path)}
                  end={item.path === '/'}
                  onClick={() => closeMenu()}
                  className={({ isActive }) =>
                    cn(
                      'flex min-h-12 items-center border-b border-border/60 text-lead',
                      isActive ? 'font-semibold text-emphasis' : 'text-foreground',
                    )
                  }
                >
                  {t.nav[item.key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  )
}
