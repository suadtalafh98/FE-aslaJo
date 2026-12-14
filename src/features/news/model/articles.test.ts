import { galleryRegion, newsArticles } from './articles'
import { isNewsSlug, newsSlugs } from './slugs'

describe('news articles', () => {
  it('has one article per slug, in slug order', () => {
    expect(newsArticles.map((a) => a.slug)).toEqual([...newsSlugs])
  })

  it('has matching Arabic and English text for every article', () => {
    for (const { slug, copy } of newsArticles) {
      for (const field of ['title', 'summary', 'coverAlt'] as const) {
        expect(copy.ar[field], `${slug} ar.${field}`).not.toBe('')
        expect(copy.en[field], `${slug} en.${field}`).not.toBe('')
      }
      expect(copy.en.body, `${slug} paragraphs`).toHaveLength(copy.ar.body.length)
    }
  })

  it('uses real ISO dates when a date is set', () => {
    for (const { slug, date } of newsArticles) {
      if (date) expect(date, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('finds gallery photos for articles that name a region', () => {
    for (const article of newsArticles) {
      if (article.galleryRegion) expect(galleryRegion(article)?.photos.length).toBeGreaterThan(0)
    }
  })

  it('recognises known slugs only', () => {
    expect(isNewsSlug('policy-brief-published')).toBe(true)
    expect(isNewsSlug('nope')).toBe(false)
  })
})
