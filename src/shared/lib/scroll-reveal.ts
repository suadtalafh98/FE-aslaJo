/**
 * Site-wide reveal-on-scroll.
 *
 * Every block of content inside a page section (and the footer) fades and rises into view
 * the first time it scrolls into the viewport. Nobody has to tag elements by hand:
 *
 * - The direct children of each section's container are revealed one by one.
 * - A list (ul/ol), or any element marked `data-reveal-children`, reveals its items in a stagger.
 * - Elements with the `reveal` class are always revealed on their own (finer control).
 * - Images and pictures zoom in gently instead of rising.
 * - Opt out with `data-reveal="off"` on an element or a whole section.
 *
 * Progressive enhancement: nothing is hidden until this script runs, so prerendered HTML,
 * no-JS visitors and people who prefer reduced motion always see all content. Content that is
 * already on screen at first load is left alone, so there is no flash of hidden content.
 */

const CANDIDATES = 'main section > * > *, footer > * > *'
const LIST = 'ul, ol, [data-reveal-children]'
const MEDIA = 'img, picture, video, figure'
const STAGGER_MS = 90
const MAX_STAGGER_STEPS = 6

type Variant = 'up' | 'zoom'

function isOptedOut(element: Element) {
  return element.closest('[data-reveal="off"]') !== null
}

/** Decorative layers (SVG ornaments, absolutely placed background photos) never move. */
function isDecorative(element: Element) {
  if (!(element instanceof HTMLElement)) return true
  for (const node of [element, element.parentElement]) {
    if (!node) continue
    const { position } = getComputedStyle(node)
    if (position === 'absolute' || position === 'fixed') return true
  }
  return false
}

function variantFor(element: Element): Variant {
  if (element.matches(MEDIA)) return 'zoom'
  const onlyChild = element.children.length === 1 ? element.firstElementChild : null
  return onlyChild?.matches(MEDIA) && !element.textContent?.trim() ? 'zoom' : 'up'
}

/** Picks the elements to reveal under `root`, in document order, without nesting. */
function collectTargets(root: ParentNode): Element[] {
  const targets = new Set<Element>(root.querySelectorAll('.reveal'))

  for (const candidate of root.querySelectorAll(CANDIDATES)) {
    // The first section of a page is its hero: it is already on screen and holds the LCP image.
    const section = candidate.closest('section')
    if (section && section === section.closest('main')?.querySelector('section')) continue
    // Explicit `.reveal` elements inside or around this block win.
    if (candidate.closest('.reveal') || candidate.querySelector('.reveal')) continue
    if (isDecorative(candidate)) continue

    if (candidate.matches(LIST)) {
      for (const item of candidate.children) targets.add(item)
    } else {
      targets.add(candidate)
    }
  }

  return [...targets].filter(
    (element) =>
      !isOptedOut(element) &&
      !element.hasAttribute('data-reveal-done') &&
      !element.hasAttribute('data-reveal'),
  )
}

function finish(element: HTMLElement) {
  element.removeAttribute('data-reveal')
  element.removeAttribute('data-revealed')
  element.style.removeProperty('--reveal-delay')
  element.setAttribute('data-reveal-done', '')
}

/**
 * Starts revealing under `root` and keeps watching it for new content (route changes,
 * filters). Returns a cleanup function. Does nothing when the user prefers reduced motion.
 */
export function startScrollReveal(root: HTMLElement = document.body): () => void {
  if (typeof IntersectionObserver === 'undefined') return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  document.documentElement.setAttribute('data-reveal-ready', '')
  let isFirstScan = true

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const element = entry.target as HTMLElement
        observer.unobserve(element)
        element.setAttribute('data-revealed', '')
        // Hand the element back to its own styles (hover transitions etc.) once it has arrived.
        const delay = Number.parseInt(element.style.getPropertyValue('--reveal-delay')) || 0
        window.setTimeout(() => finish(element), delay + 900)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  )

  const scan = () => {
    const staggerIndex = new Map<Element | null, number>()

    for (const element of collectTargets(root) as HTMLElement[]) {
      // At first load, whatever is already visible stays as it is (no flash).
      if (isFirstScan && element.getBoundingClientRect().top < window.innerHeight) {
        element.setAttribute('data-reveal-done', '')
        continue
      }

      const parent = element.parentElement
      const index = staggerIndex.get(parent) ?? 0
      staggerIndex.set(parent, index + 1)

      element.style.setProperty(
        '--reveal-delay',
        `${Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS}ms`,
      )
      element.setAttribute('data-reveal', variantFor(element))
      observer.observe(element)
    }
    isFirstScan = false
  }

  scan()

  // New page content arrives after client-side navigation and filtering: scan it too.
  let frame = 0
  const mutations = new MutationObserver(() => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(scan)
  })
  mutations.observe(root, { childList: true, subtree: true })

  return () => {
    cancelAnimationFrame(frame)
    mutations.disconnect()
    observer.disconnect()
    document.documentElement.removeAttribute('data-reveal-ready')
    for (const element of root.querySelectorAll<HTMLElement>('[data-reveal]')) finish(element)
  }
}
