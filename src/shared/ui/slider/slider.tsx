import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useState, type ReactNode } from 'react'

import { cn } from '@/shared/lib/cn'

import { Button } from '../button'

export interface SliderLabels {
  /** Accessible name of the whole slider, e.g. "Featured photos". */
  region: string
  previous: string
  next: string
  /** Name of the dot that jumps to a slide, e.g. (2, 5) => "Slide 2 of 5". */
  goTo: (index: number, total: number) => string
}

export interface SliderProps {
  /** One node per slide. Each fills the slider; size it with `className`. */
  slides: ReactNode[]
  labels: SliderLabels
  /** Milliseconds between automatic advances. 0 turns autoplay off. */
  interval?: number
  /** Show the previous / next arrows. */
  showArrows?: boolean
  /** Show the slide dots. */
  showDots?: boolean
  /** Pause autoplay while the pointer is over the slider. */
  pauseOnHover?: boolean
  className?: string
}

/** True when focus arrived by keyboard, not by a mouse click on a control. */
const isKeyboardFocus = (target: EventTarget) => {
  try {
    return target instanceof Element && target.matches(':focus-visible')
  } catch {
    return true
  }
}

/**
 * Cross-fading slider. Autoplay pauses while keyboard focus is inside (and,
 * by default, while hovered); reduced-motion users get an instant swap instead
 * of a fade. Hidden slides are inert so focus can't reach them.
 *
 * <Slider slides={[<img … />, <img … />]} labels={…} className="h-96" />
 */
export function Slider({
  slides,
  labels,
  interval = 6000,
  showArrows = true,
  showDots = true,
  pauseOnHover = true,
  className,
}: SliderProps) {
  const total = slides.length
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = useCallback((index: number) => setActive((index + total) % total), [total])

  useEffect(() => {
    if (total < 2 || interval <= 0 || paused) return
    const id = window.setTimeout(() => goTo(active + 1), interval)
    return () => window.clearTimeout(id)
  }, [active, goTo, interval, paused, total])

  const hasControls = total > 1

  return (
    <section
      aria-roledescription="carousel"
      aria-label={labels.region}
      className={cn('relative isolate overflow-hidden', className)}
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={(e) => {
        if (isKeyboardFocus(e.target)) setPaused(true)
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false)
      }}
      onKeyDown={(e) => {
        if (!hasControls) return
        const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'
        if (e.key === 'ArrowRight') goTo(active + (rtl ? -1 : 1))
        else if (e.key === 'ArrowLeft') goTo(active + (rtl ? 1 : -1))
      }}
    >
      {slides.map((slide, index) => {
        const current = index === active
        return (
          <div
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={labels.goTo(index + 1, total)}
            aria-hidden={!current}
            inert={!current}
            className={cn(
              'absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none',
              current ? 'z-0 opacity-100' : '-z-10 opacity-0',
            )}
          >
            {slide}
          </div>
        )
      })}

      {hasControls && showArrows && (
        <>
          <Button
            type="button"
            variant="outline-light"
            size="icon"
            aria-label={labels.previous}
            onClick={() => goTo(active - 1)}
            className="absolute start-4 top-1/2 z-10 -translate-y-1/2 rounded-full lg:start-8"
          >
            <ChevronRight aria-hidden data-directional />
          </Button>
          <Button
            type="button"
            variant="outline-light"
            size="icon"
            aria-label={labels.next}
            onClick={() => goTo(active + 1)}
            className="absolute end-4 top-1/2 z-10 -translate-y-1/2 rounded-full lg:end-8"
          >
            <ChevronLeft aria-hidden data-directional />
          </Button>
        </>
      )}

      {hasControls && showDots && (
        <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={labels.goTo(index + 1, total)}
              aria-current={index === active}
              onClick={() => goTo(index)}
              className="grid size-6 place-items-center"
            >
              <span
                aria-hidden
                className={cn(
                  'h-1.5 rounded-full bg-inverse-foreground transition-all duration-300',
                  index === active ? 'w-6' : 'w-1.5 opacity-50',
                )}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
