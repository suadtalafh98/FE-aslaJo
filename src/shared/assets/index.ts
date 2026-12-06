/**
 * Brand photography. Every import is optimised at build time into AVIF, WebP and JPEG
 * at several widths (see vite.config.ts), so pages never ship the 400 KB originals.
 * Render them with <ResponsiveImage> from '@/shared/ui'.
 */
import art from './images/art.jpg?responsive'
import cleanup from './images/cleanup.jpg?responsive'
import closing from './images/closing.jpg?responsive'
import community from './images/community.jpg?responsive'
import heroOakOg from './images/hero-oak.jpg?og'
import heroOak from './images/hero-oak.jpg?responsive'
import lecture from './images/lecture.jpg?responsive'
import roots from './images/roots.jpg?responsive'
import workshop from './images/workshop.jpg?responsive'

export type { Picture } from './picture'

export const images = {
  art,
  cleanup,
  closing,
  community,
  heroOak,
  lecture,
  roots,
  workshop,
} as const

/** Default social-share image (Open Graph / Twitter). */
export const socialImage = heroOakOg
