import { fieldPhoto, regions, type Region, type RegionId } from '@/features/activities'
import type { Picture } from '@/shared/assets'
import type { Localized } from '@/shared/i18n'

import { newsSlugs, type NewsSlug } from './slugs'

export type NewsCategory = 'projects' | 'publications' | 'field'

export const categoryLabels = {
  ar: { projects: 'مشاريع', publications: 'إصدارات', field: 'جلسات ميدانية' },
  en: { projects: 'Projects', publications: 'Publications', field: 'Field sessions' },
} satisfies Localized<Record<NewsCategory, string>>

interface ArticleCopy {
  title: string
  /** One or two sentences: shown on the card and as the page description. */
  summary: string
  /** Article text, one string per paragraph. */
  body: string[]
  /** Describes what the cover photo actually shows. */
  coverAlt: string
}

export interface NewsArticle {
  slug: NewsSlug
  category: NewsCategory
  /**
   * Publication date, ISO yyyy-mm-dd. Optional: articles without one show no date.
   * Add the real date when it is known.
   */
  date?: string
  cover: Picture
  /** Region whose photos are shown as the article's gallery. */
  galleryRegion?: RegionId
  /** A related page on the site, e.g. the project or the policy brief. */
  link?: { path: string; label: Localized<string> }
  copy: Localized<ArticleCopy>
}

/**
 * News articles. Every fact here comes from content already published on the site: the
 * AdaptLab Youth project page (closing-ceremony presentation), the policy brief and the
 * field-session archive. Nothing is invented; dates are left out until they are confirmed.
 */
const articles = {
  'adaptlab-closing-ceremony': {
    slug: 'adaptlab-closing-ceremony',
    category: 'projects',
    cover: fieldPhoto('aqaba', 3),
    link: {
      path: '/activities/adaptlab-youth',
      label: { ar: 'تعرّف على مشروع AdaptLab Youth', en: 'About AdaptLab Youth' },
    },
    copy: {
      ar: {
        title: 'الحفل الختامي لمشروع AdaptLab Youth وإطلاق منصة الرصد المجتمعي',
        summary:
          'اختتمت أرض السنديان مشروع AdaptLab Youth بحفل استعرض نتائج الرصد الميداني وموجز السياسات، وأطلق منصة لتوثيق الأضرار والمخاطر المناخية.',
        body: [
          'نظّمت جمعية أرض السنديان للتنمية البيئية الحفل الختامي لمشروع AdaptLab Youth – الشباب في العمل المناخي، المنفّذ بدعم من مؤسسة آنا ليند.',
          'استعرض الحفل أبرز نتائج الرصد الميداني واستبيانات المزارعين، والتحديات المناخية وممارسات التكيّف وسوء التكيّف المرصودة في المناطق المستهدفة، وشارك أبرز نتائج موجز السياسات مع الخبراء وصنّاع القرار والمجتمع المحلي.',
          'وناقش المشاركون كيفية تحليل الممارسات الزراعية وآثارها ضمن مفاهيم التكيّف وسوء التكيّف، وربط التجارب المحلية بأطر العمل المناخي الوطنية والعالمية.',
          'وشهد الحفل إطلاق منصة الرصد المجتمعي، والتعريف بآليات استخدامها في توثيق الأضرار والمخاطر المناخية، ورصد ممارسات التكيّف والاحتياجات وتحديد البؤر الساخنة.',
        ],
        coverAlt: 'ميسّرة تتحدث إلى المشاركين أمام لافتة أرض السنديان في العقبة',
      },
      en: {
        title: 'AdaptLab Youth closing ceremony launches a community monitoring platform',
        summary:
          'Ard Al-Sindyan closed the AdaptLab Youth project with a ceremony that presented the field findings and the policy brief, and launched a platform for documenting climate damage and risks.',
        body: [
          'Ard Al-Sindyan for Environmental Development held the closing ceremony of AdaptLab Youth – Youth in Climate Action, a project supported by the Anna Lindh Foundation.',
          'The ceremony presented the main findings of the field monitoring and the farmer surveys, the climate challenges, and the adaptation and maladaptation practices observed in the target areas, and shared the key findings of the policy brief with experts, decision-makers and the local community.',
          'Participants discussed how to analyse farming practices and their effects through the concepts of adaptation and maladaptation, and how to connect local experience with national and global climate frameworks.',
          'The ceremony also launched the community monitoring platform, introducing how it is used to document climate damage and risks, track adaptation practices and needs, and identify hotspots.',
        ],
        coverAlt:
          'A facilitator addressing participants in front of the Ard Al-Sindyan banner in Aqaba',
      },
    },
  },
  'policy-brief-published': {
    slug: 'policy-brief-published',
    category: 'publications',
    cover: fieldPhoto('central-jordan-valley', 1),
    link: {
      path: '/activities/policy-brief',
      label: { ar: 'اقرأ موجز السياسات', en: 'Read the policy brief' },
    },
    copy: {
      ar: {
        title: 'موجز سياسات جديد: من التكيّف إلى تجنّب سوء التكيّف',
        summary:
          'يعرض الموجز نتائج استبيان شمل 75 مزارعاً في أربع مناطق ميدانية، ويقدّم ثماني توصيات سياساتية لتعزيز التكيّف الزراعي المستدام في الأردن.',
        body: [
          'أصدرت أرض السنديان، ضمن مشروع AdaptLab Youth، موجز السياسات «من التكيّف إلى تجنّب سوء التكيّف: نحو ممارسات زراعية مستدامة في مواجهة التغيّر المناخي في الأردن».',
          'يستند الموجز إلى 75 استجابة مؤهلة من المزارعين في المناطق الميدانية: وادي عربة، وعمّان، والمشارع، والرمثا. وكان الارتفاع الشديد في درجات الحرارة أكثر التحديات المناخية التي ذكرها المزارعون (47 من 75)، يليه نقص الأمطار أو تأخرها (40)، ثم الجفاف أو نقص مياه الري (39).',
          'ويقارن الموجز النتائج الميدانية بأولويات الخطة الوطنية للتكيّف في الأردن، ويقدّم ثماني توصيات سياساتية قائمة على الأدلة.',
        ],
        coverAlt: 'متطوعة من أرض السنديان تحاور سيدات من المجتمع المحلي في وادي الأردن الأوسط',
      },
      en: {
        title: 'New policy brief: From Adaptation to Avoiding Maladaptation',
        summary:
          'The brief presents a survey of 75 farmers across four field areas and makes eight policy recommendations to strengthen sustainable agricultural adaptation in Jordan.',
        body: [
          'As part of AdaptLab Youth, Ard Al-Sindyan published the policy brief “From Adaptation to Avoiding Maladaptation: Towards sustainable agricultural practices in the face of climate change in Jordan”.',
          'The brief draws on 75 qualified responses from farmers in four field areas: Wadi Araba, Amman, Al-Mashare’ and Ramtha. Extreme heat was the climate challenge farmers cited most (47 of 75), followed by low or late rainfall (40) and drought or irrigation water shortage (39).',
          'It compares the field findings with the priorities of Jordan’s National Adaptation Plan and makes eight evidence-based policy recommendations.',
        ],
        coverAlt:
          'An Ard Al-Sindyan volunteer talking with local women in the Central Jordan Valley',
      },
    },
  },
  'aqaba-dialogue-sessions': {
    slug: 'aqaba-dialogue-sessions',
    category: 'field',
    cover: fieldPhoto('aqaba', 1),
    galleryRegion: 'aqaba',
    copy: {
      ar: {
        title: 'جلسات حوارية مع أهالي قطر ورحمة في العقبة',
        summary:
          'جلسات حوارية بالتعاون مع البلدية للاستماع إلى احتياجات المجتمع المحلي وأولوياته البيئية.',
        body: [
          'عقدت أرض السنديان جلسات حوارية مع أهالي منطقة قطر ورحمة في العقبة، بالتعاون مع البلدية، للاستماع إلى احتياجات المجتمع المحلي وأولوياته البيئية.',
          'وجاءت الجلسات ضمن الزيارات الميدانية والمشاركة المجتمعية في مشروع AdaptLab Youth، وعُقدت في قاعة بلدية قطر ورحمة.',
        ],
        coverAlt: 'جلسة حوارية مجتمعية نظمتها أرض السنديان في العقبة',
      },
      en: {
        title: 'Dialogue sessions with residents of Qatar and Rahma, Aqaba',
        summary:
          'Dialogue sessions, held with the municipality, to hear the local community’s needs and environmental priorities.',
        body: [
          'Ard Al-Sindyan held dialogue sessions with residents of Qatar and Rahma in Aqaba, together with the municipality, to hear the local community’s needs and environmental priorities.',
          'The sessions were part of the AdaptLab Youth field visits and community engagement, and took place in the Qatar and Rahma municipality hall.',
        ],
        coverAlt: 'A community dialogue session run by Ard Al-Sindyan in Aqaba',
      },
    },
  },
  'central-jordan-valley-interviews': {
    slug: 'central-jordan-valley-interviews',
    category: 'field',
    cover: fieldPhoto('central-jordan-valley', 2),
    galleryRegion: 'central-jordan-valley',
    copy: {
      ar: {
        title: 'لقاءات ومقابلات مع المجتمع المحلي في وادي الأردن الأوسط',
        summary: 'لقاءات ومقابلات فردية مع أبناء المجتمع المحلي لجمع آرائهم وتجاربهم.',
        body: [
          'التقى فريق أرض السنديان بأبناء المجتمع المحلي في وادي الأردن الأوسط، وأجرى مقابلات فردية لجمع آرائهم وتجاربهم.',
          'وتأتي هذه اللقاءات ضمن العمل الميداني لمشروع AdaptLab Youth، الذي يرصد ممارسات التكيّف الزراعي ويستمع إلى تجارب المزارعين وملاحظاتهم.',
        ],
        coverAlt: 'لقاء مع أبناء المجتمع المحلي في وادي الأردن الأوسط',
      },
      en: {
        title: 'Meetings and interviews with residents of the Central Jordan Valley',
        summary:
          'Meetings and one-to-one interviews with local residents to gather their views and experiences.',
        body: [
          'The Ard Al-Sindyan team met residents of the Central Jordan Valley and held one-to-one interviews to gather their views and experiences.',
          'The meetings were part of the AdaptLab Youth fieldwork, which documents agricultural adaptation practices and listens to farmers’ experiences and observations.',
        ],
        coverAlt: 'A meeting with local residents in the Central Jordan Valley',
      },
    },
  },
  'northern-jordan-valley-discussions': {
    slug: 'northern-jordan-valley-discussions',
    category: 'field',
    cover: fieldPhoto('northern-jordan-valley', 1),
    galleryRegion: 'northern-jordan-valley',
    copy: {
      ar: {
        title: 'جلسات نقاش جماعية في وادي الأردن الشمالي',
        summary: 'جلسات نقاش تجمع أفراد المجتمع حول قضايا البيئة والتنمية المستدامة.',
        body: [
          'نظّمت أرض السنديان جلسات نقاش جماعية في وادي الأردن الشمالي، جمعت أفراد المجتمع حول قضايا البيئة والتنمية المستدامة.',
          'وتأتي الجلسات ضمن الزيارات الميدانية والمشاركة المجتمعية في مشروع AdaptLab Youth.',
        ],
        coverAlt: 'جلسة نقاش جماعية في وادي الأردن الشمالي',
      },
      en: {
        title: 'Group discussions in the Northern Jordan Valley',
        summary:
          'Discussions bringing community members together around environmental and sustainable-development issues.',
        body: [
          'Ard Al-Sindyan held group discussions in the Northern Jordan Valley, bringing community members together around environmental and sustainable-development issues.',
          'The sessions were part of the AdaptLab Youth field visits and community engagement.',
        ],
        coverAlt: 'A group discussion in the Northern Jordan Valley',
      },
    },
  },
  'youth-climate-training': {
    slug: 'youth-climate-training',
    category: 'projects',
    cover: fieldPhoto('northern-jordan-valley', 3),
    link: {
      path: '/activities/adaptlab-youth',
      label: { ar: 'تعرّف على مراحل المشروع', en: 'See the project phases' },
    },
    copy: {
      ar: {
        title: 'تدريب 10 شباب وشابات على التكيّف المناخي والعمل الميداني',
        summary:
          'انطلق مشروع AdaptLab Youth ببناء قدرات فريق شبابي على مفاهيم التكيّف وسوء التكيّف وأدوات البحث الميداني.',
        body: [
          'في المرحلة الأولى من مشروع AdaptLab Youth، درّبت أرض السنديان 10 شباب وشابات على مفاهيم التكيّف مع التغيّر المناخي وسوء التكيّف، وأدوات البحث والعمل الميداني.',
          'وشكّل الفريق نواة المراحل التالية من المشروع: تصميم أدوات البحث وجمع البيانات، ثم الزيارات الميدانية واللقاءات مع المزارعين في المناطق المستهدفة.',
        ],
        coverAlt: 'جلسة نقاش جماعية في وادي الأردن الشمالي',
      },
      en: {
        title: '10 young people trained in climate adaptation and fieldwork',
        summary:
          'AdaptLab Youth began by training a youth team in adaptation, maladaptation and field-research tools.',
        body: [
          'In the first phase of AdaptLab Youth, Ard Al-Sindyan trained 10 young women and men in the concepts of climate-change adaptation and maladaptation, and in research and fieldwork tools.',
          'The team went on to carry the project’s next phases: designing the research tools and collecting data, then the field visits and meetings with farmers in the target areas.',
        ],
        coverAlt: 'A group discussion in the Northern Jordan Valley',
      },
    },
  },
} satisfies Record<NewsSlug, NewsArticle & { slug: NewsSlug }>

/** All articles, in the order of `newsSlugs` (newest first). */
export const newsArticles: readonly NewsArticle[] = newsSlugs.map((slug) => articles[slug])

export function getNewsArticle(slug: NewsSlug): NewsArticle {
  return articles[slug]
}

/** The field-session region whose photos form the article's gallery, if it has one. */
export function galleryRegion(article: NewsArticle): Region | undefined {
  return article.galleryRegion && regions.find((r) => r.id === article.galleryRegion)
}
