import { images, type Picture } from '@/shared/assets'
import banner from '@/shared/assets/lcoy/banner.jpg?responsive'
import partnerships from '@/shared/assets/lcoy/partnerships.jpg?responsive'
import climateJustice from '@/shared/assets/lcoy/climate-justice.jpg?responsive'
import energySector from '@/shared/assets/lcoy/energy-sector.jpg?responsive'
import carbonFootprint from '@/shared/assets/lcoy/carbon-footprint.jpg?responsive'
import copSimulation from '@/shared/assets/lcoy/cop-simulation.jpg?responsive'
import waterHarvesting from '@/shared/assets/lcoy/water-harvesting.jpg?responsive'
import storytelling from '@/shared/assets/lcoy/storytelling.jpg?responsive'
import seedlings from '@/shared/assets/lcoy/seedlings.jpg?responsive'
import childrenActivities from '@/shared/assets/lcoy/children-activities.jpg?responsive'
import organisingTeam from '@/shared/assets/lcoy/organising-team.jpg?responsive'
import outdoorStage from '@/shared/assets/lcoy/outdoor-stage.jpg?responsive'
import sosCorner from '@/shared/assets/lcoy/sos-corner.jpg?responsive'
import trainingClimate from '@/shared/assets/lcoy/training-climate.jpg?responsive'
import trainingAgricultureWater from '@/shared/assets/lcoy/training-agriculture-water.jpg?responsive'
import trainingIndustryEnergy from '@/shared/assets/lcoy/training-industry-energy.jpg?responsive'
import fieldTrip from '@/shared/assets/lcoy/field-trip.jpg?responsive'
import agriculturalLand from '@/shared/assets/lcoy/agricultural-land.jpg?responsive'
import handover from '@/shared/assets/lcoy/handover.jpg?responsive'
import ministryOfEnvironment from '@/shared/assets/lcoy/ministry-of-environment.png'
import type { Localized } from '@/shared/i18n'

/** Local Conference of Youth on Climate Change (LCOY) 2025. */

export const lcoyPhotos = { hero: images.lcoyCover, about: banner } satisfies Record<
  string,
  Picture
>

export const ministryLogo = {
  src: ministryOfEnvironment,
  width: 203,
  height: 148,
  name: { ar: 'وزارة البيئة', en: 'Ministry of Environment' } satisfies Localized<string>,
}

export interface LcoyPhoto {
  id: string
  photo: Picture
  copy: Localized<{ caption: string; alt: string }>
}

/** Blue Zone sessions. */
export const lcoyBlueZone: LcoyPhoto[] = [
  {
    id: 'partnerships',
    photo: partnerships,
    copy: {
      ar: { caption: 'أثر الشراكات', alt: 'جلسة نقاشية على المسرح بمشاركة أربعة متحدثين' },
      en: {
        caption: 'The impact of partnerships',
        alt: 'Four speakers in a panel discussion on stage',
      },
    },
  },
  {
    id: 'climate-justice',
    photo: climateJustice,
    copy: {
      ar: {
        caption: 'العدالة المناخية: أثر التغير المناخي على الفئات الأكثر هشاشة',
        alt: 'متحدثون في جلسة نقاشية أمام شاشة المؤتمر',
      },
      en: {
        caption: 'Climate justice: the impact of climate change on the most vulnerable groups',
        alt: 'Speakers in a panel discussion in front of the conference screen',
      },
    },
  },
  {
    id: 'energy-sector',
    photo: energySector,
    copy: {
      ar: { caption: 'واقع قطاع الطاقة', alt: 'متحدث يجلس أمام ميكروفون' },
      en: { caption: 'The state of the energy sector', alt: 'A speaker sitting at a microphone' },
    },
  },
]

/** Green Zone sessions and activities. */
export const lcoyGreenZone: LcoyPhoto[] = [
  {
    id: 'carbon-footprint',
    photo: carbonFootprint,
    copy: {
      ar: { caption: 'البصمة الكربونية وطرق حسابها', alt: 'مشاركون يتابعون الجلسة في قاعة دراسية' },
      en: {
        caption: 'The carbon footprint and how to calculate it',
        alt: 'Participants following the session in a classroom',
      },
    },
  },
  {
    id: 'cop-simulation',
    photo: copSimulation,
    copy: {
      ar: { caption: 'محاكاة مؤتمر الأطراف', alt: 'مشاركون يجلسون في قاعة المحاكاة' },
      en: { caption: 'COP simulation', alt: 'Participants sitting in the simulation room' },
    },
  },
  {
    id: 'water-harvesting',
    photo: waterHarvesting,
    copy: {
      ar: { caption: 'تقنيات الحصاد المائي', alt: 'مشاركات يتابعن الجلسة ويبتسمن' },
      en: {
        caption: 'Water-harvesting techniques',
        alt: 'Participants smiling as they follow the session',
      },
    },
  },
  {
    id: 'storytelling',
    photo: storytelling,
    copy: {
      ar: {
        caption: 'صناعة القصة البيئية المؤثرة',
        alt: 'مشاركون يستمعون في جلسة عن القصة البيئية',
      },
      en: {
        caption: 'Creating powerful environmental stories',
        alt: 'Participants listening in a session on environmental storytelling',
      },
    },
  },
  {
    id: 'seedlings',
    photo: seedlings,
    copy: {
      ar: { caption: 'توزيع الأشتال', alt: 'حضور يتسلّمون شتلة مزهرة تحت مظلة في الخارج' },
      en: {
        caption: 'Seedling distribution',
        alt: 'Guests receiving a flowering plant under an outdoor canopy',
      },
    },
  },
  {
    id: 'children-activities',
    photo: childrenActivities,
    copy: {
      ar: { caption: 'أنشطة للأطفال', alt: 'حضور يجلسون على العشب أمام شاشة كبيرة في الخارج' },
      en: {
        caption: 'Activities for children',
        alt: 'People sitting on the grass in front of a large outdoor screen',
      },
    },
  },
]

/** Photo album, in display order. */
export const lcoyAlbum: LcoyPhoto[] = [
  {
    id: 'organising-team',
    photo: organisingTeam,
    copy: {
      ar: { caption: 'الفريق المنظم', alt: 'أعضاء الفريق المنظم أمام لوحة المؤتمر' },
      en: {
        caption: 'The organising team',
        alt: 'Members of the organising team in front of the conference banner',
      },
    },
  },
  {
    id: 'outdoor-stage',
    photo: outdoorStage,
    copy: {
      ar: { caption: 'المسرح الخارجي', alt: 'فرقة موسيقية تغني على المسرح الخارجي' },
      en: { caption: 'The outdoor stage', alt: 'A band performing on the outdoor stage' },
    },
  },
  {
    id: 'sos-corner',
    photo: sosCorner,
    copy: {
      ar: { caption: 'ركن SOS', alt: 'متحدثة بالميكروفون بجانب مشاركين على المسرح' },
      en: {
        caption: 'The SOS corner',
        alt: 'A speaker with a microphone beside two participants on stage',
      },
    },
  },
  {
    id: 'training-climate',
    photo: trainingClimate,
    copy: {
      ar: { caption: 'تدريب المناخ', alt: 'متدربون في قاعة تدريب المناخ' },
      en: { caption: 'Climate training', alt: 'Trainees in the climate training room' },
    },
  },
  {
    id: 'training-agriculture-water',
    photo: trainingAgricultureWater,
    copy: {
      ar: { caption: 'تدريب الزراعة والمياه', alt: 'متدربون حول طاولة اجتماعات كبيرة' },
      en: {
        caption: 'Agriculture and water training',
        alt: 'Trainees around a large meeting table',
      },
    },
  },
  {
    id: 'training-industry-energy',
    photo: trainingIndustryEnergy,
    copy: {
      ar: { caption: 'تدريب الصناعة والطاقة', alt: 'متدربون يدوّنون الملاحظات حول طاولة' },
      en: { caption: 'Industry and energy training', alt: 'Trainees taking notes at a table' },
    },
  },
  {
    id: 'field-trip',
    photo: fieldTrip,
    copy: {
      ar: { caption: 'الرحلة الميدانية', alt: 'صورة جماعية للمشاركين في منطقة صخرية مفتوحة' },
      en: {
        caption: 'The field trip',
        alt: 'A group photo of participants in an open rocky landscape',
      },
    },
  },
  {
    id: 'agricultural-land',
    photo: agriculturalLand,
    copy: {
      ar: { caption: 'حماية الأراضي الزراعية', alt: 'مشارك يتحدث بالميكروفون من بين الحضور' },
      en: {
        caption: 'Protecting agricultural land',
        alt: 'A participant speaking into a microphone from the audience',
      },
    },
  },
  {
    id: 'handover',
    photo: handover,
    copy: {
      ar: { caption: 'التسليم', alt: 'الحضور يصفّقون في قاعة المؤتمر' },
      en: { caption: 'The handover', alt: 'The audience applauding in the conference hall' },
    },
  },
]

export interface LcoyCopy {
  name: string
  tagline: string
  heroAlt: string
  place: string
  about: { title: string; body: string; photoAlt: string }
  blueZone: string
  greenZone: string
  album: string
  partners: string
}

export const lcoyContent = {
  ar: {
    name: 'مؤتمر الشباب المحلي للتغير المناخي LCOY 2025',
    tagline: '"الشباب في قلب المساهمات المحددة وطنيا NDC"',
    heroAlt: 'جمهور المؤتمر في القاعة يتابع متحدثًا على المنصة',
    place: 'جامعة الشرق الأوسط، عمّان',
    about: {
      title: 'مساحة لصوت الشباب في العمل المناخي',
      body: 'جمع المؤتمر الشباب في جامعة الشرق الأوسط في عمّان، لمناقشة تغيّر المناخ ودور الشباب في المساهمات المحددة وطنيًا.',
      photoAlt: 'لوحة خضراء كبيرة تحمل شعار LCOY وعبارة #نحو_أردن_أخضر',
    },
    blueZone: 'المنطقة الزرقاء',
    greenZone: 'المنطقة الخضراء',
    album: 'ألبوم الصور',
    partners: 'الشركاء',
  },
  en: {
    name: 'Local Conference of Youth on Climate Change (LCOY) 2025',
    tagline: '“Youth at the heart of the Nationally Determined Contributions (NDC)”',
    heroAlt: 'The conference audience in the hall listening to a speaker at the podium',
    place: 'Middle East University, Amman',
    about: {
      title: 'A space for young voices in climate action',
      body: 'The conference brought young people together at Middle East University in Amman to discuss climate change and the role of youth in the Nationally Determined Contributions.',
      photoAlt:
        'A large green banner with the LCOY logo and the Arabic hashtag “Towards a green Jordan”',
    },
    blueZone: 'Blue Zone',
    greenZone: 'Green Zone',
    album: 'Photo album',
    partners: 'Partners',
  },
} satisfies Localized<LcoyCopy>
