import type { Picture } from '@/shared/assets'
import type { Localized } from '@/shared/i18n'

/**
 * Open Dialogue on Climate Change. Content and layout from the design
 * "صفحة الحوار المفتوح حول المناخ.pdf"; the English is a translation.
 *
 * Details the design leaves open are `null` and shown as labelled placeholders. Fill them in
 * here only: put photos in ../assets and import them with `?responsive`.
 */

export const dialogueHero: Picture | null = null

interface SessionCopy {
  title: string
  body: string
  participants: string
  outcomes: string[]
  photoAlt: string
  photoPlaceholder: string
}

export interface DialogueSession {
  id: string
  /** ISO date (YYYY-MM-DD). */
  date: string | null
  place: Localized<string> | null
  photo: Picture | null
  copy: Localized<SessionCopy>
}

export const dialogueSessions: DialogueSession[] = [
  {
    id: 'party-programmes',
    date: '2024-08-31',
    place: { ar: 'مساحة ليوان للشباب، عمّان', en: 'Liwan Youth Space, Amman' },
    photo: null,
    copy: {
      ar: {
        title: 'البيئة في برامج الأحزاب الأردنية',
        body: 'مع تحديث المنظومة السياسية، أعدّت الأحزاب برامج تشمل البيئة. ناقشت الجلسة هذه البرامج ومدى ملاءمتها للواقع الأردني.',
        participants: 'شباب، خبراء، مجتمع مدني، أحزاب أردنية',
        outcomes: [
          'إنشاء صندوق لتعويض المتضررين من تغيّر المناخ، ضمن البنك المركزي',
          'تشكيل فرق عمل متخصصة بالمناخ داخل الأحزاب، وتدريب أعضائها',
          'بناء البرامج البيئية للأحزاب على تقييم فعلي لاحتياجات القطاعات',
          'شراكة دائمة بين الأحزاب ومؤسسات المجتمع المدني في العمل المناخي',
        ],
        photoAlt: 'مشاركون في جلسة الحوار حول البيئة في برامج الأحزاب الأردنية',
        photoPlaceholder: 'صورة الجلسة الأولى',
      },
      en: {
        title: 'The environment in Jordanian party programmes',
        body: 'As the political system was modernised, parties drew up programmes that cover the environment. The session discussed these programmes and how well they fit the reality in Jordan.',
        participants: 'young people, experts, civil society, Jordanian political parties',
        outcomes: [
          'Set up a fund within the Central Bank to compensate people harmed by climate change',
          'Form specialised climate teams within parties and train their members',
          'Base parties’ environmental programmes on a real assessment of sector needs',
          'Build a lasting partnership between parties and civil society organisations on climate action',
        ],
        photoAlt:
          'Participants in the dialogue session on the environment in Jordanian party programmes',
        photoPlaceholder: 'Photo of the first session',
      },
    },
  },
  {
    id: 'water-diplomacy',
    date: '2024-09-03',
    place: { ar: 'INWRDAM، عمّان', en: 'INWRDAM, Amman' },
    photo: null,
    copy: {
      ar: {
        title: 'تقاطع تغيّر المناخ والدبلوماسية المائية في الأردن',
        body: 'يتقاسم الأردن معظم مياهه السطحية والجوفية مع دول الجوار. بحثت الجلسة كيف يدعم العمل المناخي والدبلوماسية المائية أحدهما الآخر، وكيف يشارك الشباب فيهما.',
        participants: 'شباب، خبراء، مجتمع مدني، وزارات وممثلون حكوميون، منظمات دولية وغير حكومية',
        outcomes: [
          'صياغة رواية أردنية عن أثر تغيّر المناخ، تعزّز موقف الأردن في المحافل الدولية',
          'تعزيز قدرات المفاوضين لتأمين تمويل مشاريع التكيّف',
          'مأسسة العمل المناخي في الوزارات، بمرجعية مركزية واضحة للتنسيق',
          'ربط البحث الأكاديمي باحتياجات القطاعات الفعلية، كالزراعة والمياه',
        ],
        photoAlt: 'مشاركون في جلسة الحوار حول تغيّر المناخ والدبلوماسية المائية',
        photoPlaceholder: 'صورة الجلسة الثانية',
      },
      en: {
        title: 'Where climate change meets water diplomacy in Jordan',
        body: 'Jordan shares most of its surface and groundwater with neighbouring countries. The session explored how climate action and water diplomacy can support each other, and how young people can take part in both.',
        participants:
          'young people, experts, civil society, ministries and government representatives, international and non-governmental organisations',
        outcomes: [
          'Shape a Jordanian narrative on the impact of climate change that strengthens Jordan’s position in international forums',
          'Build negotiators’ capacity to secure funding for adaptation projects',
          'Institutionalise climate action in ministries, with a clear central body for coordination',
          'Link academic research to the real needs of sectors such as agriculture and water',
        ],
        photoAlt: 'Participants in the dialogue session on climate change and water diplomacy',
        photoPlaceholder: 'Photo of the second session',
      },
    },
  },
  {
    id: 'national-adaptation-plan',
    date: null,
    place: null,
    photo: null,
    copy: {
      ar: {
        title: 'الخطة الوطنية للتكيّف',
        body: 'بحثت الجلسة مدى ملاءمة الخطة الوطنية للتكيّف (National Adaptation Plan) لاحتياجات التكيّف في القطاعات المختلفة في الأردن.',
        participants: 'ممثلو وزارات، مجتمع مدني، ناشطون شباب، مؤسسات أممية',
        outcomes: [
          'إشراك المزارعين والفئات الأكثر هشاشة في صنع القرارات المتعلقة بآليات التكيّف، مع تدريبهم ودعمهم في الاستعداد للكوارث المناخية',
          'مأسسة مشاركة الشباب في تنفيذ الخطة ومتابعتها، لتحويل أولويات الخطة إلى حلول محلية',
          'دعم مبادرات التكيّف المحلية التي يقودها الشباب بالتمويل والإرشاد الفني، وربطها بالقطاعات الأكثر تأثرًا كالمياه والزراعة',
        ],
        photoAlt: 'مشاركون في جلسة الحوار حول الخطة الوطنية للتكيّف',
        photoPlaceholder: 'صورة الجلسة الثالثة',
      },
      en: {
        title: 'The National Adaptation Plan',
        body: 'The session examined how well the National Adaptation Plan fits the adaptation needs of different sectors in Jordan.',
        participants: 'ministry representatives, civil society, young activists, UN agencies',
        outcomes: [
          'Involve farmers and the most vulnerable groups in decisions on adaptation measures, and train and support them to prepare for climate disasters',
          'Institutionalise young people’s role in implementing and following up the plan, to turn its priorities into local solutions',
          'Support youth-led local adaptation initiatives with funding and technical guidance, and link them to the most affected sectors, such as water and agriculture',
        ],
        photoAlt: 'Participants in the dialogue session on the National Adaptation Plan',
        photoPlaceholder: 'Photo of the third session',
      },
    },
  },
]

export interface DialogueCopy {
  name: string
  tagline: string
  about: { title: string; body: string }
  sessions: {
    title: string
    session: (index: number) => string
    participants: string
    outcomes: string
  }
  heroAlt: string
  placeholders: { hero: string; date: string; place: string }
}

export const dialogueContent = {
  ar: {
    name: 'الحوار المفتوح حول تغيّر المناخ',
    tagline: 'سلسلة جلسات تجمع الشباب وصنّاع القرار حول سياسات المناخ في الأردن',
    about: {
      title: 'مساحة يلتقي فيها الشباب بالأحزاب والوزارات والخبراء',
      body: 'تنظّم أرض السنديان جلسات حوار مفتوح بين ناشطي المناخ الشباب والمجتمع المدني وأصحاب القرار. تطرح كل جلسة قضية واحدة، وتخرج بتوصيات عملية.',
    },
    sessions: {
      title: 'جلسات الحوار',
      session: (i) => `الجلسة ${i}`,
      participants: 'شارك:',
      outcomes: 'أبرز ما خرج به الحوار',
    },
    heroAlt: 'مشاركون حول طاولة الحوار المفتوح حول تغيّر المناخ',
    placeholders: { hero: 'صورة الواجهة: طاولة الحوار', date: '[التاريخ]', place: '[المكان]' },
  },
  en: {
    name: 'Open Dialogue on Climate Change',
    tagline:
      'A series of sessions bringing young people and decision-makers together on climate policy in Jordan',
    about: {
      title: 'A space where young people meet parties, ministries and experts',
      body: 'Ard Al-Sindyan holds open dialogue sessions between young climate activists, civil society and decision-makers. Each session takes up one issue and ends with practical recommendations.',
    },
    sessions: {
      title: 'Dialogue sessions',
      session: (i) => `Session ${i}`,
      participants: 'Took part:',
      outcomes: 'Key outcomes',
    },
    heroAlt: 'Participants around the table at the Open Dialogue on Climate Change',
    placeholders: { hero: 'Cover photo: the dialogue table', date: '[Date]', place: '[Place]' },
  },
} satisfies Localized<DialogueCopy>
