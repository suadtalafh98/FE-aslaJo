import { images, type Picture } from '@/shared/assets'
import sparkitt from '@/shared/assets/eco-media/sparkitt.jpeg'
import type { Localized } from '@/shared/i18n'

/** ECO Media, an environmental journalism project. */

export const ecoMediaPhotos = {
  hero: images.ecoMediaResidents,
  about: images.ecoMediaMeeting,
} satisfies Record<string, Picture>

export const sparkittLogo = { src: sparkitt, width: 231, height: 141, name: 'Sparkitt' }

interface StageCopy {
  /** Short caption for the photo album. */
  label: string
  title: string
  body: string
  photoAlt: string
}

interface Stage {
  id: string
  photo: Picture
  /** Shown large with its description; the other stages go in the photo album. */
  featured?: boolean
  /** Keep the top of a portrait photo in view when it is cropped. */
  cropTop?: boolean
  copy: Localized<StageCopy>
}

/** ECO Media stages, in display order. */
export const ecoMediaStages: Stage[] = [
  {
    id: 'training',
    photo: images.ecoMediaTraining,
    featured: true,
    copy: {
      ar: {
        label: 'التدريب',
        title: 'التدريب',
        body: 'جلسات تدريبية تجمع المشاركين حول المفاهيم المناخية وطرق تناولها إعلاميًا.',
        photoAlt: 'مدرّبة تشرح أمام المشاركين في قاعة تدريب',
      },
      en: {
        label: 'Training',
        title: 'Training',
        body: 'Training sessions that bring participants together around climate concepts and how to cover them in the media.',
        photoAlt: 'A trainer speaking to participants in a training room',
      },
    },
  },
  {
    id: 'discussion-groups',
    photo: images.ecoMediaGroups,
    copy: {
      ar: {
        label: 'مجموعات النقاش',
        title: 'مجموعات النقاش',
        body: 'لقاءات حول طاولة واحدة لتبادل الآراء ومناقشة القضايا البيئية.',
        photoAlt: 'مشاركون يتناقشون حول طاولة اجتماعات',
      },
      en: {
        label: 'Discussion groups',
        title: 'Discussion groups',
        body: 'Meetings around one table to exchange views and discuss environmental issues.',
        photoAlt: 'Participants in discussion around a meeting table',
      },
    },
  },
  {
    id: 'report-writing',
    photo: images.ecoMediaWriting,
    cropTop: true,
    copy: {
      ar: {
        label: 'إعداد التقارير',
        title: 'إعداد التقارير',
        body: 'مراجعة نصوص التقارير الصحفية وتطويرها مع المشاركين.',
        photoAlt: 'متحدث يقف بجانب شاشة تعرض نص تقرير',
      },
      en: {
        label: 'Report writing',
        title: 'Preparing the reports',
        body: 'Reviewing and developing the text of the press reports with the participants.',
        photoAlt: 'A speaker standing beside a screen that shows the text of a report',
      },
    },
  },
  {
    id: 'first-report',
    photo: images.ecoMediaFirstReport,
    copy: {
      ar: {
        label: 'التقرير الأول',
        title: 'التقرير الأول',
        body: 'أول تقرير صحفي ضمن ECO Media.',
        photoAlt: 'ثمار ليمون خضراء وأوراق مصفرّة على شجرة',
      },
      en: {
        label: 'First report',
        title: 'The first report',
        body: 'The first press report produced within ECO Media.',
        photoAlt: 'Green lemons and yellowing leaves on a tree',
      },
    },
  },
  {
    id: 'parliament',
    photo: images.ecoMediaParliament,
    featured: true,
    copy: {
      ar: {
        label: 'مع صنّاع القرار',
        title: 'نقاش مع أعضاء مجلس النواب',
        body: 'عرض القضايا التي تناولتها التقارير ومناقشتها مع أعضاء من مجلس النواب.',
        photoAlt: 'متحدثان أمام المشاركين في جلسة نقاش مع أعضاء مجلس النواب',
      },
      en: {
        label: 'With decision-makers',
        title: 'Discussion with members of parliament',
        body: 'Presenting the issues raised in the reports and discussing them with members of parliament.',
        photoAlt: 'Two speakers facing participants at a discussion with members of parliament',
      },
    },
  },
]

export interface EcoMediaCopy {
  name: string
  tagline: string
  heroAlt: string
  about: { title: string; body: string; photoAlt: string }
  partners: string
}

export const ecoMediaContent = {
  ar: {
    name: 'مشروع ECO Media',
    tagline: 'إعلام بيئي يبدأ من الناس',
    heroAlt: 'جلسة تجمع صحفيين مع أهالي المنطقة في قاعة محلية',
    about: {
      title: 'من الميدان إلى صنّاع القرار',
      body: 'يربط ECO Media بين التدريب والعمل الميداني والصحافة: يستمع إلى الأهالي، ويحوّل قضاياهم البيئية إلى تقارير، ثم يناقشها مع صنّاع القرار.',
      photoAlt: 'فريق يجلس حول طاولات اجتماع ويدوّن الملاحظات',
    },
    partners: 'الشركاء',
  },
  en: {
    name: 'ECO Media Project',
    tagline: 'Environmental media that starts with people',
    heroAlt: 'Journalists sitting with local residents in a community hall',
    about: {
      title: 'From the field to decision-makers',
      body: 'ECO Media connects training, fieldwork and journalism: it listens to residents, turns their environmental issues into reports, and discusses them with decision-makers.',
      photoAlt: 'A team sitting around meeting tables and taking notes',
    },
    partners: 'Partners',
  },
} satisfies Localized<EcoMediaCopy>
