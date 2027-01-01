import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

/** Opens a page and waits until React has hydrated it (forms and menus are interactive). */
async function gotoReady(page: Page, path: string) {
  await page.goto(path)
  await page.locator('html[data-hydrated]').waitFor({ state: 'attached' })
}

const pages = [
  '/',
  '/about',
  '/activities',
  '/activities/policy-brief',
  '/activities/adaptlab-youth',
  '/activities/lcoy',
  '/activities/eco-media',
  '/activities/climate-dialogue',
  '/news',
  '/news/lcoy-2025-closing',
  '/contact',
  '/en',
  '/en/about',
  '/en/activities',
  '/en/activities/policy-brief',
  '/en/activities/adaptlab-youth',
  '/en/activities/lcoy',
  '/en/activities/eco-media',
  '/en/activities/climate-dialogue',
  '/en/news',
  '/en/news/lcoy-2025-closing',
  '/en/contact',
]

test.describe('prerendered pages', () => {
  // Audit pages as they finally appear: with reduced motion the scroll reveal hides nothing,
  // otherwise axe reads not-yet-revealed (transparent) blocks as low contrast.
  test.use({ reducedMotion: 'reduce' })

  for (const path of pages) {
    test(`${path} has content, metadata and no a11y violations`, async ({ page }) => {
      const errors: string[] = []
      page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()))
      page.on('pageerror', (error) => errors.push(error.message))

      await gotoReady(page, path)

      const isEnglish = path.startsWith('/en')
      await expect(page.locator('html')).toHaveAttribute('dir', isEnglish ? 'ltr' : 'rtl')
      await expect(page.locator('html')).toHaveAttribute('lang', isEnglish ? 'en' : 'ar')
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
      await expect(page.locator('meta[name="description"]')).toHaveCount(1)

      // Nothing may stick out sideways: on phones that zooms the whole page out.
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow).toBe(0)

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
      expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])

      // Hydration must succeed silently (no React mismatch errors).
      expect(errors).toEqual([])
    })
  }
})

test('the HTML works before JavaScript runs', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('/en/about')

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'A tree rooted in the land, branching towards the future.',
  )
  await expect(page).toHaveTitle('About | Ard Al-Sindyan')
  await context.close()
})

test('content below the fold reveals as it scrolls into view', async ({ page }) => {
  await gotoReady(page, '/en/about')
  const heading = page.getByRole('heading', { name: 'Our Values' })
  const block = page.locator('[data-reveal]').filter({ has: heading })

  // Waiting off-screen, hidden until it scrolls in…
  await expect(block).toHaveCSS('opacity', '0')
  await heading.scrollIntoViewIfNeeded()
  // …then fully visible and handed back to its own styles.
  await expect(heading).toBeVisible()
  await expect(block).toHaveCount(0)
  await expect(page.locator('[data-reveal-done]').filter({ has: heading })).toHaveCSS(
    'opacity',
    '1',
  )
})

test('opted-out long text stays visible with animations on', async ({ page }) => {
  // The brief's full text sets data-reveal="off"; it must never be hidden by the reveal styles.
  await gotoReady(page, '/activities/policy-brief')
  const article = page.locator('[data-reveal="off"]')
  await expect(article).toHaveCSS('opacity', '1')

  const conclusion = page.getByRole('heading', { name: '10. الخلاصة' })
  await conclusion.scrollIntoViewIfNeeded()
  await expect(conclusion).toBeVisible()
  await expect(article).toHaveCSS('opacity', '1')
})

test('switching language keeps the current page', async ({ page }) => {
  await gotoReady(page, '/about')
  await page.getByRole('link', { name: 'Switch to English' }).click()

  await expect(page).toHaveURL('/en/about')
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
  await expect(page).toHaveTitle('About | Ard Al-Sindyan')

  await page.getByRole('link', { name: /العربية/ }).click()
  await expect(page).toHaveURL('/about')
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
})

test('navigation moves focus to the new page content', async ({ page, isMobile }) => {
  await gotoReady(page, '/en')
  if (isMobile) await page.getByRole('button', { name: 'Menu' }).click()
  await page
    .getByRole('navigation', { name: 'Main' })
    .getByRole('link', { name: 'Contact' })
    .filter({ visible: true })
    .click()

  await expect(page).toHaveURL('/en/contact')
  await expect(page.locator('main')).toBeFocused()
  await expect(page).toHaveTitle('Contact | Ard Al-Sindyan')
})

test('the activities page lists only the projects', async ({ page }) => {
  await gotoReady(page, '/en/activities')
  const main = page.getByRole('main')
  await expect(main.getByRole('article')).toHaveCount(3)
  await expect(main.getByRole('heading', { name: 'Aqaba' })).toHaveCount(0)
})

test('project cards on the activities page open the project pages', async ({ page }) => {
  await gotoReady(page, '/activities')
  await page
    .getByRole('link', { name: /استكشف المشروع مؤتمر الشباب المحلي للتغير المناخي LCOY 2025/ })
    .click()

  await expect(page).toHaveURL('/activities/lcoy')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'مؤتمر الشباب المحلي للتغير المناخي LCOY 2025',
  )
})

test('contact page lists email, phone and address', async ({ page }) => {
  await gotoReady(page, '/en/contact')
  const main = page.getByRole('main')

  await expect(main.getByRole('link', { name: /info@asla-jo\.org/ })).toHaveAttribute(
    'href',
    'mailto:info@asla-jo.org',
  )
  await expect(main.getByRole('link', { name: /\+962 7 8111 9345/ })).toHaveAttribute(
    'href',
    'tel:+962781119345',
  )
  await expect(main.getByRole('link', { name: /King Abdullah II Street/ })).toHaveAttribute(
    'target',
    '_blank',
  )
})

test('contact page links to the social profiles in a new tab', async ({ page }) => {
  await gotoReady(page, '/en/contact')

  for (const name of ['Instagram', 'Facebook']) {
    const link = page.getByRole('main').getByRole('link', { name: new RegExp(name) })
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', /noopener/)
  }
})

test('unknown URLs show the 404 page', async ({ page }) => {
  await gotoReady(page, '/en/does-not-exist')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
})
