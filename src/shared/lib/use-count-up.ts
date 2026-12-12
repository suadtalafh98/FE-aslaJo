import { useLayoutEffect, useRef } from 'react'

/** Fast start, long gentle landing: big numbers settle instead of stopping dead. */
export function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - 2 ** (-10 * t)
}

interface CountUpOptions {
  /** Length of the count, in ms. */
  duration?: number
  /** Wait before counting, in ms: staggers a row of figures. */
  delay?: number
}

/**
 * Counts a figure up from 0 the first time it is in view: straight away if it is on screen
 * when the page loads, otherwise when it scrolls in.
 *
 * Attach `rootRef` to the figure's container and `numberRef` to the element whose only child
 * is the number's text. While counting, the hook writes that text and the container's
 * `--progress` custom property (eased, 0 → 1) directly, and sets `data-counting` on the
 * container: one React render, no re-render per frame.
 *
 * Progressive enhancement: React renders the final value, so the prerendered HTML, no-JS
 * visitors, crawlers and screen readers always get the real number. The reset to 0 runs in a
 * layout effect, before the hydrated page is painted. Nothing animates when the user prefers
 * reduced motion.
 */
export function useCountUp<Root extends HTMLElement, Num extends HTMLElement>(
  value: number,
  { duration = 1600, delay = 0 }: CountUpOptions = {},
) {
  const rootRef = useRef<Root>(null)
  const numberRef = useRef<Num>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    const text = numberRef.current?.firstChild
    if (!root || !text || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const render = (t: number) => {
      const progress = easeOutExpo(t)
      // Writes the existing text node, so React keeps owning it.
      text.nodeValue = String(Math.round(value * progress))
      root.style.setProperty('--progress', String(progress))
    }

    render(0)
    root.setAttribute('data-counting', '')
    let frame = 0
    let timer = 0

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        timer = window.setTimeout(() => {
          const start = performance.now()
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1)
            render(t)
            if (t < 1) frame = requestAnimationFrame(tick)
            else root.removeAttribute('data-counting')
          }
          frame = requestAnimationFrame(tick)
        }, delay)
      },
      { threshold: 0.6 },
    )
    observer.observe(root)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
      render(1)
      root.removeAttribute('data-counting')
    }
  }, [value, duration, delay])

  return { rootRef, numberRef }
}
