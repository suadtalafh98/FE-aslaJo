import { act, render } from '@testing-library/react'
import { createElement } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { easeOutExpo, useCountUp } from './use-count-up'

/** Captures the observer callback so a test can "scroll" the figure into view. */
function mockIntersectionObserver() {
  let callback: IntersectionObserverCallback = () => {}
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb
      }
      observe() {}
      disconnect() {}
    },
  )
  return {
    enterView: () =>
      callback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver),
  }
}

function mockReducedMotion(reduce: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: reduce, media: query }))
}

function Figure({ value, delay = 0 }: { value: number; delay?: number }) {
  const { rootRef, numberRef } = useCountUp<HTMLDivElement, HTMLSpanElement>(value, {
    duration: 1000,
    delay,
  })
  return createElement(
    'div',
    { ref: rootRef, 'data-testid': 'root' },
    createElement('span', { ref: numberRef, 'data-testid': 'number' }, value),
  )
}

function renderFigure(value: number, delay = 0) {
  const view = render(createElement(Figure, { value, delay }))
  return {
    ...view,
    number: () => view.getByTestId('number').textContent,
    root: () => view.getByTestId('root'),
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('easeOutExpo', () => {
  it('runs from 0 to exactly 1 and front-loads the motion', () => {
    expect(easeOutExpo(0)).toBe(0)
    expect(easeOutExpo(1)).toBe(1)
    expect(easeOutExpo(0.5)).toBeGreaterThan(0.9)
  })
})

describe('useCountUp', () => {
  it('shows the final value when IntersectionObserver is unavailable', () => {
    vi.stubGlobal('IntersectionObserver', undefined)
    expect(renderFigure(75).number()).toBe('75')
  })

  it('shows the final value when the user prefers reduced motion', () => {
    mockIntersectionObserver()
    mockReducedMotion(true)
    const figure = renderFigure(75)
    expect(figure.number()).toBe('75')
    expect(figure.root()).not.toHaveAttribute('data-counting')
  })

  it('counts from 0 to the value once the figure is in view, after its delay', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'requestAnimationFrame', 'performance'] })
    const observer = mockIntersectionObserver()
    mockReducedMotion(false)
    const figure = renderFigure(75, 200)

    expect(figure.number()).toBe('0')
    expect(figure.root()).toHaveAttribute('data-counting')
    expect(figure.root().style.getPropertyValue('--progress')).toBe('0')

    act(() => observer.enterView())
    act(() => vi.advanceTimersByTime(200 + 300))
    const midway = Number(figure.number())
    expect(midway).toBeGreaterThan(0)
    expect(midway).toBeLessThan(75)

    act(() => vi.advanceTimersByTime(1000))
    expect(figure.number()).toBe('75')
    expect(figure.root().style.getPropertyValue('--progress')).toBe('1')
    expect(figure.root()).not.toHaveAttribute('data-counting')
  })

  it('restores the final value if the figure unmounts mid-count', () => {
    mockIntersectionObserver()
    mockReducedMotion(false)
    const figure = renderFigure(75)
    const number = figure.getByTestId('number')
    expect(number.textContent).toBe('0')
    figure.unmount()
    expect(number.textContent).toBe('75')
  })
})
