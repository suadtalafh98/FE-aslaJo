import { createContext } from 'react'

import type { HeadData } from './head'

/**
 * Server-side only: the prerenderer passes a collector so the page's <head> can be
 * captured during render and written into the static HTML. In the browser it is null.
 */
export interface HeadCollector {
  head?: HeadData
  collect(head: HeadData): void
}

export function createHeadCollector(): HeadCollector {
  return {
    head: undefined,
    collect(head) {
      this.head = head
    },
  }
}

export const HeadCollectorContext = createContext<HeadCollector | null>(null)
