import { applyHead, buildHead, headToHtml } from './head'

const meta = { title: 'من نحن', description: 'وصف <الصفحة> & "اقتباس"', path: '/about' }

describe('buildHead', () => {
  it('derives title, direction and canonical URL from the locale', () => {
    const ar = buildHead(meta, 'ar')
    expect(ar.title).toBe('من نحن | أرض السنديان')
    expect(ar).toMatchObject({ lang: 'ar', dir: 'rtl' })
    expect(ar.tags).toContainEqual({
      tag: 'link',
      attrs: { rel: 'canonical', href: 'http://localhost:5173/about' },
    })

    const en = buildHead({ ...meta, title: 'About' }, 'en')
    expect(en).toMatchObject({ title: 'About | Ard Al-Sindyan', lang: 'en', dir: 'ltr' })
  })

  it('links every language version, plus x-default', () => {
    const hrefs = buildHead(meta, 'en')
      .tags.filter((t) => t.attrs.rel === 'alternate')
      .map((t) => [t.attrs.hreflang, t.attrs.href])

    expect(hrefs).toEqual([
      ['ar', 'http://localhost:5173/about'],
      ['en', 'http://localhost:5173/en/about'],
      ['x-default', 'http://localhost:5173/about'],
    ])
  })

  it('marks noindex pages', () => {
    const head = buildHead({ ...meta, noindex: true }, 'ar')
    expect(head.tags).toContainEqual({
      tag: 'meta',
      attrs: { name: 'robots', content: 'noindex, follow' },
    })
  })
})

describe('headToHtml', () => {
  it('escapes values so content can never inject markup', () => {
    const html = headToHtml(buildHead(meta, 'ar'))
    expect(html).toContain('&lt;الصفحة&gt; &amp; &quot;اقتباس&quot;')
    expect(html).not.toContain('<الصفحة>')
  })
})

describe('applyHead', () => {
  it('replaces previously managed tags instead of duplicating them', () => {
    applyHead(buildHead(meta, 'ar'))
    applyHead(buildHead({ ...meta, title: 'About' }, 'en'))

    expect(document.title).toBe('About | Ard Al-Sindyan')
    expect(document.documentElement).toHaveAttribute('dir', 'ltr')
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1)
  })
})
