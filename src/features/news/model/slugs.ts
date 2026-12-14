/**
 * URL slug of every news article, newest first. This order is the order on the news page.
 *
 * Kept apart from the articles themselves (which import photos) so the router can list
 * the prerendered /news/<slug> pages without pulling any article data into the main bundle.
 */
export const newsSlugs = [
  'adaptlab-closing-ceremony',
  'policy-brief-published',
  'aqaba-dialogue-sessions',
  'central-jordan-valley-interviews',
  'northern-jordan-valley-discussions',
  'youth-climate-training',
] as const

export type NewsSlug = (typeof newsSlugs)[number]

export function isNewsSlug(value: unknown): value is NewsSlug {
  return newsSlugs.includes(value as NewsSlug)
}
