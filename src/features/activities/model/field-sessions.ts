import type { Picture } from '@/shared/assets'
import type { Localized } from '@/shared/i18n'

/**
 * Field-session photography, grouped by region. Owned by the activities feature on
 * purpose: other pages use the brand photos in '@/shared/assets', and the module
 * boundaries keep these photos from leaking elsewhere.
 *
 * To add a photo, drop a web-sized JPEG (≤ 2000px, EXIF stripped) into the region's
 * folder under ../assets. It is picked up automatically, in file-name order, and
 * optimised at build time like every `?responsive` import.
 */

const globs = {
  aqaba: import.meta.glob<Picture>('../assets/aqaba/*.jpg', {
    eager: true,
    query: '?responsive',
    import: 'default',
  }),
  'central-jordan-valley': import.meta.glob<Picture>('../assets/central-jordan-valley/*.jpg', {
    eager: true,
    query: '?responsive',
    import: 'default',
  }),
  'northern-jordan-valley': import.meta.glob<Picture>('../assets/northern-jordan-valley/*.jpg', {
    eager: true,
    query: '?responsive',
    import: 'default',
  }),
}

export type RegionId = keyof typeof globs

export function isRegionId(value: unknown): value is RegionId {
  return typeof value === 'string' && Object.hasOwn(globs, value)
}

interface RegionCopy {
  name: string
  summary: string
  /** Alt text for every photo of the region; position is appended by the UI. */
  photoAlt: string
}

export interface Region {
  id: RegionId
  photos: readonly Picture[]
  copy: Localized<RegionCopy>
}

function sortedPhotos(glob: Record<string, Picture>): Picture[] {
  return Object.keys(glob)
    .sort()
    .map((path) => glob[path]!)
}

const regionCopy = {
  aqaba: {
    ar: {
      name: 'العقبة',
      summary:
        'جلسات حوارية مع أهالي منطقة قطر ورحمة بالتعاون مع البلدية، للاستماع إلى احتياجات المجتمع المحلي وأولوياته البيئية.',
      photoAlt: 'جلسة حوارية مجتمعية في العقبة',
    },
    en: {
      name: 'Aqaba',
      summary:
        'Dialogue sessions with residents of Qatar and Rahma, held with the municipality, to hear the local community’s needs and environmental priorities.',
      photoAlt: 'A community dialogue session in Aqaba',
    },
  },
  'central-jordan-valley': {
    ar: {
      name: 'وادي الأردن الأوسط',
      summary: 'لقاءات ومقابلات فردية مع أبناء المجتمع المحلي لجمع آرائهم وتجاربهم.',
      photoAlt: 'لقاء مع أبناء المجتمع المحلي في وادي الأردن الأوسط',
    },
    en: {
      name: 'Central Jordan Valley',
      summary:
        'Meetings and one-to-one interviews with local residents to gather their views and experiences.',
      photoAlt: 'A meeting with local residents in the Central Jordan Valley',
    },
  },
  'northern-jordan-valley': {
    ar: {
      name: 'وادي الأردن الشمالي',
      summary: 'جلسات نقاش جماعية تجمع أفراد المجتمع حول قضايا البيئة والتنمية المستدامة.',
      photoAlt: 'جلسة نقاش جماعية في وادي الأردن الشمالي',
    },
    en: {
      name: 'Northern Jordan Valley',
      summary:
        'Group discussions bringing community members together around environmental and sustainable-development issues.',
      photoAlt: 'A group discussion in the Northern Jordan Valley',
    },
  },
} satisfies Record<RegionId, Localized<RegionCopy>>

export const regions: readonly Region[] = (Object.keys(globs) as RegionId[]).map((id) => ({
  id,
  photos: sortedPhotos(globs[id]),
  copy: regionCopy[id],
}))

/** Banner photo for the activities page: the wide shot of the Aqaba session hall. */
export const activitiesHeroImage: Picture = regions[0]!.photos[0]!
