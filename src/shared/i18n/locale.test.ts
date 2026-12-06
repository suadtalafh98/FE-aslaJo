import { getLocaleFromPath, localizePath, stripLocale, switchLocalePath } from './locale'

describe('locale routing', () => {
  it.each([
    ['/', 'ar'],
    ['/about', 'ar'],
    ['/en', 'en'],
    ['/en/contact', 'en'],
    ['/english-tips', 'ar'], // only an exact "/en" segment counts
  ] as const)('%s is %s', (path, locale) => {
    expect(getLocaleFromPath(path)).toBe(locale)
  })

  it('strips the locale prefix', () => {
    expect(stripLocale('/en')).toBe('/')
    expect(stripLocale('/en/about')).toBe('/about')
    expect(stripLocale('/about')).toBe('/about')
  })

  it('builds locale-specific paths', () => {
    expect(localizePath('/', 'ar')).toBe('/')
    expect(localizePath('/', 'en')).toBe('/en')
    expect(localizePath('about', 'en')).toBe('/en/about')
  })

  it('switches the same page to the other language', () => {
    expect(switchLocalePath('/en/activities', 'ar')).toBe('/activities')
    expect(switchLocalePath('/contact', 'en')).toBe('/en/contact')
    expect(switchLocalePath('/', 'en')).toBe('/en')
  })
})
