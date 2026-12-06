import { env } from '@/shared/config/env'
import { site } from '@/shared/config/site'
import { localeMeta, localizePath, locales, type Locale } from '@/shared/i18n'

/** What a page declares about itself. Everything else in <head> is derived from it. */
export interface PageMeta {
  title: string
  description: string
  /** Locale-neutral path of the page, e.g. '/about'. Used for canonical and hreflang URLs. */
  path: string
  /** Absolute or root-relative URL of the social preview image. */
  image?: string
  /** Keep the page out of search results (404, thank-you pages…). */
  noindex?: boolean
}

export interface HeadTag {
  tag: 'meta' | 'link'
  attrs: Record<string, string>
}

export interface HeadData {
  title: string
  lang: string
  dir: 'rtl' | 'ltr'
  tags: HeadTag[]
}

const absolute = (url: string) => (/^https?:\/\//.test(url) ? url : `${env.siteUrl}${url}`)

/**
 * Pure function: page meta + locale → everything that belongs in <head>.
 * Shared by the prerenderer (serialised into HTML) and the browser (applied on navigation),
 * so crawlers and users always see identical tags.
 */
export function buildHead(meta: PageMeta, locale: Locale): HeadData {
  const siteName = site.name[locale]
  const title = meta.title === siteName ? siteName : `${meta.title} | ${siteName}`
  const url = absolute(localizePath(meta.path, locale))
  const { dir, htmlLang, ogLocale } = localeMeta[locale]

  const metaTag = (attrs: Record<string, string>): HeadTag => ({ tag: 'meta', attrs })
  const linkTag = (attrs: Record<string, string>): HeadTag => ({ tag: 'link', attrs })

  const tags: HeadTag[] = [
    metaTag({ name: 'description', content: meta.description }),
    linkTag({ rel: 'canonical', href: url }),
    ...locales.map((l) =>
      linkTag({ rel: 'alternate', hreflang: l, href: absolute(localizePath(meta.path, l)) }),
    ),
    linkTag({
      rel: 'alternate',
      hreflang: 'x-default',
      href: absolute(localizePath(meta.path, 'ar')),
    }),
    metaTag({ property: 'og:type', content: 'website' }),
    metaTag({ property: 'og:site_name', content: siteName }),
    metaTag({ property: 'og:title', content: title }),
    metaTag({ property: 'og:description', content: meta.description }),
    metaTag({ property: 'og:url', content: url }),
    metaTag({ property: 'og:locale', content: ogLocale }),
    ...locales
      .filter((l) => l !== locale)
      .map((l) => metaTag({ property: 'og:locale:alternate', content: localeMeta[l].ogLocale })),
    metaTag({ name: 'twitter:card', content: 'summary_large_image' }),
    metaTag({ name: 'twitter:title', content: title }),
    metaTag({ name: 'twitter:description', content: meta.description }),
  ]

  if (meta.image) {
    tags.push(
      metaTag({ property: 'og:image', content: absolute(meta.image) }),
      metaTag({ name: 'twitter:image', content: absolute(meta.image) }),
    )
  }
  if (meta.noindex) tags.push(metaTag({ name: 'robots', content: 'noindex, follow' }))

  return { title, lang: htmlLang, dir, tags }
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Serialises head tags for the prerendered HTML. `data-seo` lets the client replace them later. */
export function headToHtml(head: HeadData): string {
  const tags = head.tags.map(({ tag, attrs }) => {
    const attributes = Object.entries(attrs)
      .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
      .join(' ')
    return `<${tag} data-seo ${attributes}>`
  })
  return [`<title>${escapeHtml(head.title)}</title>`, ...tags].join('\n    ')
}

/** Applies head data to the live document (client-side navigation). */
export function applyHead(head: HeadData, doc: Document = document): void {
  doc.title = head.title
  doc.documentElement.lang = head.lang
  doc.documentElement.dir = head.dir
  doc.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
  for (const { tag, attrs } of head.tags) {
    const el = doc.createElement(tag)
    el.setAttribute('data-seo', '')
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value)
    doc.head.append(el)
  }
}
