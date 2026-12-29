import type { Picture } from '@/shared/assets'
import type { Localized } from '@/shared/i18n'

/**
 * Muntijat project. Content and layout from the design "صفحة منتجات.pdf"; the English is a
 * translation.
 *
 * The design leaves several details open. They are `null` below and the page shows a
 * labelled placeholder for each one, as the design does. Fill them in here only: put photos
 * in ../assets, import them with `?responsive`, and the placeholders disappear.
 */

export const muntijatDetails: {
  date: Localized<string> | null
  region: Localized<string> | null
  /** One or two sentences on the problem women farmers face in the area. */
  reason: Localized<string> | null
} = { date: null, region: null, reason: null }

export const muntijatFacts: { key: 'farmers' | 'sessions' | 'compost'; value: number | null }[] = [
  { key: 'farmers', value: null },
  { key: 'sessions', value: null },
  { key: 'compost', value: null },
]

export type MuntijatPhoto = 'hero' | 'compost' | 'training' | 'making'

export const muntijatPhotos: Record<MuntijatPhoto, Picture | null> = {
  hero: null,
  compost: null,
  training: null,
  making: null,
}

/** Photo album, in display order. */
export const muntijatAlbum: (Picture | null)[] = [null, null, null, null]

interface PartnerLogo {
  src: string
  width: number
  height: number
  name: Localized<string>
}

export const muntijatPartners: { role: 'supporter' | 'partner'; logo: PartnerLogo | null }[] = [
  { role: 'supporter', logo: null },
  { role: 'partner', logo: null },
]

export interface MuntijatCopy {
  name: string
  tagline: string
  facts: Record<(typeof muntijatFacts)[number]['key'], string>
  about: { title: string; body: string }
  activities: { title: string; training: string; making: string }
  album: { title: string; photo: (index: number) => string }
  partners: { title: string }
  photoAlt: Record<MuntijatPhoto, string>
  /** Labels of the placeholders for details that are still open. */
  placeholders: {
    date: string
    region: string
    reason: string
    photos: Record<MuntijatPhoto, string>
    logos: Record<(typeof muntijatPartners)[number]['role'], string>
  }
}

export const muntijatContent = {
  ar: {
    name: 'مشروع منتجات',
    tagline: 'مزارعات يحوّلن المخلفات العضوية إلى سماد، ويتكيّفن مع تغيّر المناخ',
    facts: {
      farmers: 'مزارعة تدرّبت',
      sessions: 'جلسة تدريبية',
      compost: 'كغ من الكومبوست أُنتجت',
    },
    about: {
      title: 'من مخلفات المزرعة إلى سماد عضوي',
      body: 'درّب المشروع المزارعات على آليات التكيّف مع تغيّر المناخ، وعلى تحويل المخلفات العضوية إلى كومبوست، أي سماد عضوي.',
    },
    activities: {
      title: 'ماذا نفّذنا',
      training: 'التدريب على آليات التكيّف',
      making: 'تحويل المخلفات إلى كومبوست',
    },
    album: { title: 'ألبوم الصور', photo: (i) => `صورة ${i}` },
    partners: { title: 'الشركاء والداعمون' },
    photoAlt: {
      hero: 'مزارعات مشروع منتجات أثناء العمل',
      compost: 'كومة من الكومبوست أنتجتها المزارعات',
      training: 'مزارعات في جلسة تدريب على آليات التكيّف',
      making: 'مزارعات يصنعن الكومبوست من المخلفات العضوية',
    },
    placeholders: {
      date: '[تاريخ التنفيذ]',
      region: '[المنطقة]',
      reason: '[جملة عن سبب المشروع: ما المشكلة التي تواجهها المزارعات في المنطقة؟]',
      photos: {
        hero: 'صورة الواجهة: المزارعات أثناء العمل',
        compost: 'صورة كومة الكومبوست',
        training: 'صورة جلسة التدريب',
        making: 'صورة صنع الكومبوست',
      },
      logos: { supporter: 'شعار الداعم', partner: 'شعار شريك' },
    },
  },
  en: {
    name: 'Muntijat Project',
    tagline: 'Women farmers turning organic waste into compost and adapting to climate change',
    facts: {
      farmers: 'women farmers trained',
      sessions: 'training sessions',
      compost: 'kg of compost produced',
    },
    about: {
      title: 'From farm waste to organic fertiliser',
      body: 'The project trained women farmers in ways to adapt to climate change, and in turning organic waste into compost, an organic fertiliser.',
    },
    activities: {
      title: 'What we did',
      training: 'Training in adaptation methods',
      making: 'Turning waste into compost',
    },
    album: { title: 'Photo album', photo: (i) => `Photo ${i}` },
    partners: { title: 'Partners and supporters' },
    photoAlt: {
      hero: 'Women farmers of the Muntijat project at work',
      compost: 'A pile of compost produced by the women farmers',
      training: 'Women farmers at a training session on adaptation methods',
      making: 'Women farmers making compost from organic waste',
    },
    placeholders: {
      date: '[Implementation date]',
      region: '[Area]',
      reason: '[A sentence on why: what problem do women farmers in the area face?]',
      photos: {
        hero: 'Cover photo: the farmers at work',
        compost: 'Photo of the compost pile',
        training: 'Photo of the training session',
        making: 'Photo of compost making',
      },
      logos: { supporter: 'Supporter logo', partner: 'Partner logo' },
    },
  },
} satisfies Localized<MuntijatCopy>
