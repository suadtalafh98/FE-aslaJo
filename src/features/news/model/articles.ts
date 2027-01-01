import { fieldPhoto, regions, type Region, type RegionId } from '@/features/activities'
import { images, type Picture } from '@/shared/assets'
import lcoyClosing from '@/shared/assets/lcoy/handover.jpg?responsive'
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
  /** Pages on other sites, e.g. a platform or press coverage. Opened in a new tab. */
  externalLinks?: { url: string; label: Localized<string> }[]
  copy: Localized<ArticleCopy>
}

/**
 * News articles. The platform launch is the association's own text; the LCOY story only uses
 * details shown on the conference page, and the compost-training story follows the JO24
 * report it links to. Dates are left out until they are confirmed.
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
    externalLinks: [
      {
        url: 'https://ee.kobotoolbox.org/x/5B2MjDrp',
        label: { ar: 'أبلغ الآن من خلال المنصة', en: 'Report now on the platform' },
      },
      {
        url: 'https://img.alwakeelnews.com/Section_1/%D8%A3%D8%AE%D8%A8%D8%A7%D8%B1-%D9%85%D8%AD%D9%84%D9%8A%D8%A9/%D8%AC%D9%85%D8%B9%D9%8A%D8%A9-%D8%A3%D8%B1%D8%B6-%D8%A7%D9%84%D8%B3%D9%86%D8%AF%D9%8A%D8%A7%D9%86-%D8%AA%D8%B7%D9%84%D9%82-%D9%85%D9%86%D8%B5%D8%A9-%D9%84%D9%84%D8%B1%D8%B5%D8%AF-%D8%A7%D9%84%D9%85%D8%AC%D8%AA%D9%85%D8%B9%D9%8A-%D9%84%D8%AA%D9%88%D8%AB%D9%8A%D9%82-%D8%A7%D8%AB%D8%A7%D8%B1-%D8%A7%D9%84%D8%AA%D8%BA%D9%8A%D8%B1-%D8%A7%D9%84%D9%85%D9%86%D8%A7%D8%AE%D9%8A_802925',
        label: {
          ar: 'اقرأ الخبر في الوكيل الإخباري',
          en: 'Read the story on Alwakeel News (Arabic)',
        },
      },
    ],
    copy: {
      ar: {
        title: 'جمعية أرض السنديان للتنمية البيئية تطلق منصة للإبلاغ عن المخاطر المناخية',
        summary:
          'منصة إلكترونية تُمكّن المزارعين من الإبلاغ عن المخاطر المناخية التي تواجه مزارعهم، وتوثيق آثارها واحتياجاتهم.',
        body: [
          'في ظل التحديات المتزايدة التي يفرضها التغير المناخي على القطاع الزراعي، تطلق جمعية أرض السنديان للتنمية البيئية منصة إلكترونية تُمكّن المزارعين من الإبلاغ عن المخاطر المناخية التي تواجه مزارعهم، وتوثيق آثارها واحتياجاتهم، لتكون هذه البلاغات جسراً للتواصل والتشبيك مع الخبراء والجهات الرسمية والحكومية المعنية، والمساهمة في الوصول إلى استجابات وحلول مناسبة.',
          'مخاطر مزرعتك لابد أن تُسمع.. واحتياجاتك يجب أن تصل.',
          '📍 لا تتردد في الإبلاغ عن أي خطر مناخي تواجهه مزرعتك، فكل بلاغ يساهم في بناء صورة أوضح عن التحديات الزراعية، ويدعم جهود التكيّف وتعزيز صمود المجتمعات الزراعية.',
          'يأتي إطلاق المنصة ضمن مشروع AdaptLab Youth | الشباب في العمل المناخي.',
        ],
        coverAlt: 'ميسّرة تتحدث إلى المشاركين أمام لافتة أرض السنديان في العقبة',
      },
      en: {
        title:
          'Ard Al-Sindyan for Environmental Development launches a platform for reporting climate risks',
        summary:
          'An online platform that lets farmers report the climate risks facing their farms and document the effects and their needs.',
        body: [
          'As climate change places growing pressure on agriculture, Ard Al-Sindyan for Environmental Development is launching an online platform that lets farmers report the climate risks facing their farms and document the effects and their needs. The reports will serve as a bridge to experts and the relevant official and government bodies, and help in reaching suitable responses and solutions.',
          'The risks to your farm must be heard, and your needs must get through.',
          '📍 Do not hesitate to report any climate risk your farm faces. Every report helps build a clearer picture of the challenges in agriculture, and supports adaptation and the resilience of farming communities.',
          'The platform is launched as part of the AdaptLab Youth | Youth in Climate Action project.',
        ],
        coverAlt:
          'A facilitator addressing participants in front of the Ard Al-Sindyan banner in Aqaba',
      },
    },
  },
  'lcoy-2025-closing': {
    slug: 'lcoy-2025-closing',
    category: 'projects',
    cover: lcoyClosing,
    link: {
      path: '/activities/lcoy',
      label: { ar: 'شاهد صور المؤتمر', en: 'See the conference photos' },
    },
    externalLinks: [
      {
        url: 'https://petra.gov.jo/grades/index.php/ar/news/%D8%A7%D8%AE%D8%AA%D8%AA%D8%A7%D9%85-%D9%81%D8%B9%D8%A7%D9%84%D9%8A%D8%A7%D8%AA-%D9%85%D8%A4%D8%AA%D9%85%D8%B1-%D8%A7%D9%84%D8%B4%D8%A8%D8%A7%D8%A8-%D8%A7%D9%84%D9%85%D8%AD%D9%84%D9%8A-%D9%84%D9%84%D8%AA%D8%BA%D9%8A%D8%B1-%D8%A7%D9%84%D9%85%D9%86%D8%A7%D8%AE%D9%8A',
        label: { ar: 'اقرأ الخبر في وكالة بترا', en: 'Read the story on Petra (Arabic)' },
      },
    ],
    copy: {
      ar: {
        title: 'اختتام فعاليات مؤتمر الشباب المحلي للتغير المناخي',
        summary:
          'اختُتمت في جامعة الشرق الأوسط في عمّان فعاليات مؤتمر الشباب المحلي للتغير المناخي LCOY 2025.',
        body: [
          'اختُتمت في جامعة الشرق الأوسط في عمّان فعاليات مؤتمر الشباب المحلي للتغير المناخي LCOY 2025، الذي عُقد بعنوان "الشباب في قلب المساهمات المحددة وطنيا NDC".',
          'وناقشت جلسات المنطقة الزرقاء أثر الشراكات، والعدالة المناخية وأثر التغير المناخي على الفئات الأكثر هشاشة، وواقع قطاع الطاقة.',
          'وضمّت المنطقة الخضراء جلسات وأنشطة عن البصمة الكربونية، ومحاكاة مؤتمر الأطراف، وتقنيات الحصاد المائي، وصناعة القصة البيئية المؤثرة، إلى جانب توزيع الأشتال وأنشطة للأطفال.',
        ],
        coverAlt: 'الحضور يصفّقون في قاعة المؤتمر',
      },
      en: {
        title: 'Local Conference of Youth on Climate Change concludes',
        summary:
          'The Local Conference of Youth on Climate Change (LCOY) 2025 has concluded at Middle East University in Amman.',
        body: [
          'The Local Conference of Youth on Climate Change (LCOY) 2025 has concluded at Middle East University in Amman. Its theme was “Youth at the heart of the Nationally Determined Contributions (NDC)”.',
          'Blue Zone sessions discussed the impact of partnerships, climate justice and the effect of climate change on the most vulnerable groups, and the state of the energy sector.',
          'The Green Zone offered sessions and activities on the carbon footprint, a COP simulation, water harvesting and environmental storytelling, along with seedling distribution and activities for children.',
        ],
        coverAlt: 'The audience applauding in the conference hall',
      },
    },
  },
  'compost-training': {
    slug: 'compost-training',
    category: 'projects',
    date: '2023-08-17',
    cover: images.newsCover,
    externalLinks: [
      {
        url: 'https://jo24.net/article/480675',
        label: { ar: 'اقرأ الخبر في جو 24', en: 'Read the story on JO24 (Arabic)' },
      },
    ],
    copy: {
      ar: {
        title: 'جمعية أرض السنديان تدريب عاملات في الزراعة على صناعة السماد العضوي',
        summary:
          'اختتمت الجمعية في محافظة إربد مشروع "مُنتِجات" لتدريب النساء العاملات في القطاع الزراعي على صناعة السماد العضوي (الكومبوست).',
        body: [
          'اختتمت جمعية أرض السنديان للتنمية البيئية في محافظة إربد مشروع "مُنتِجات" لتدريب النساء العاملات في القطاع الزراعي على صناعة السماد العضوي (الكومبوست).',
          'استمر المشروع أسبوعين، ودرّب عشر سيدات من صاحبات المشاريع الزراعية الصغيرة والمتوسطة، بالشراكة مع الكلية الجامعية الوطنية للتكنولوجيا (NUCT)، وبدعم من مؤسسة رواد المستقبل لتمكين أفراد المجتمعات في المجالات البيئية والتعليمية.',
          'وتنوعت الورش بين النظرية والعملية، بالتعاون مع بلدية إربد الكبرى التي تنتج السماد العضوي من مخلفات الخضار والفواكه والأشجار بدلاً من التخلص منها كنفايات.',
          'ويحاكي المشروع أهداف الجمعية الأساسية، وعلى رأسها دمج التنمية البيئية في عجلة الاقتصاد الوطني، بما يسهم في استدامة الموارد وتخفيف التلوث البيئي.',
        ],
        coverAlt: 'حضور يجلسون على العشب أمام شاشة كبيرة تعرض أرضًا متشققة من الجفاف',
      },
      en: {
        title: 'Ard Al-Sindyan trains women farm workers to make organic compost',
        summary:
          'The association concluded “Muntijat” in Irbid Governorate, a project that trained women working in agriculture to make organic compost.',
        body: [
          'Ard Al-Sindyan for Environmental Development concluded “Muntijat” in Irbid Governorate, a project that trained women working in agriculture to make organic compost.',
          'Over two weeks, the project trained ten women who own small and medium-sized farming businesses. It was run in partnership with the National University College of Technology (NUCT), with support from the Ruwad Al-Mustaqbal foundation, which works to empower communities in the environmental and educational fields.',
          'The workshops were both theoretical and practical, and were held in cooperation with Greater Irbid Municipality, which makes compost from vegetable, fruit and tree waste instead of discarding it.',
          'The project reflects the association’s core goals, above all making environmental development part of the national economy, which helps sustain resources and reduce pollution.',
        ],
        coverAlt:
          'People sitting on the grass in front of a large screen showing drought-cracked land',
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
