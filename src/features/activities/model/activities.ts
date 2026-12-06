import { images, type Picture } from '@/shared/assets'
import type { Localized } from '@/shared/i18n'

/**
 * Activity catalogue. Static today; when a CMS or API arrives, only this module
 * (and an api/ folder) changes — components already consume the `Activity` shape.
 */

export const activityCategories = [
  'lectures',
  'workshops',
  'cleanups',
  'biodiversity',
  'community',
  'art',
] as const

export type ActivityCategory = (typeof activityCategories)[number]

export function isActivityCategory(value: unknown): value is ActivityCategory {
  return activityCategories.includes(value as ActivityCategory)
}

export const categoryLabels = {
  ar: {
    lectures: 'المحاضرات والندوات العلمية',
    workshops: 'ورش التوعية البيئية',
    cleanups: 'حملات النظافة البيئية',
    biodiversity: 'جولات استكشاف التنوع الحيوي',
    community: 'الأنشطة المجتمعية والاجتماعية',
    art: 'الفن والبيئة',
  },
  en: {
    lectures: 'Scientific Lectures & Seminars',
    workshops: 'Environmental Awareness Workshops',
    cleanups: 'Environmental Cleaning Campaigns',
    biodiversity: 'Biodiversity Exploration Trips',
    community: 'Community & Social Activities',
    art: 'Art & Environment',
  },
} satisfies Localized<Record<ActivityCategory, string>>

interface ActivityCopy {
  title: string
  summary: string
  imageAlt: string
}

export interface Activity {
  id: string
  category: ActivityCategory
  image: Picture
  featured?: boolean
  copy: Localized<ActivityCopy>
}

export const activities: readonly Activity[] = [
  {
    id: 'biodiversity-trips',
    category: 'biodiversity',
    image: images.community,
    featured: true,
    copy: {
      ar: {
        title: 'جولات استكشاف التنوع الحيوي',
        summary:
          'جولات ميدانية للتعرف على النباتات والكائنات البرية في الطبيعة الأردنية وأهمية المحافظة عليها.',
        imageAlt: 'مجموعة من المشاركين يستكشفون النباتات البرية',
      },
      en: {
        title: 'Biodiversity Exploration Trips',
        summary:
          "Field trips to discover the plants and wildlife of Jordan's nature and why protecting them matters.",
        imageAlt: 'A group of participants exploring wild plants',
      },
    },
  },
  {
    id: 'lectures',
    category: 'lectures',
    image: images.lecture,
    copy: {
      ar: {
        title: 'المحاضرات والندوات العلمية',
        summary: 'لقاءات علمية تنقل المعرفة البيئية إلى المجتمع بلغة قريبة وواضحة.',
        imageAlt: 'محاضرة عن النباتات المحلية في الأردن أمام جمهور',
      },
      en: {
        title: 'Scientific Lectures & Seminars',
        summary:
          'Scientific talks that bring environmental knowledge to the community in a clear, accessible way.',
        imageAlt: 'A lecture on the native plants of Jordan in front of an audience',
      },
    },
  },
  {
    id: 'cleanups',
    category: 'cleanups',
    image: images.cleanup,
    copy: {
      ar: {
        title: 'حملات النظافة البيئية',
        summary: 'حملات تطوعية لتنظيف المواقع الطبيعية والحد من النفايات.',
        imageAlt: 'متطوعون يجمعون النفايات في وادٍ صخري',
      },
      en: {
        title: 'Environmental Cleaning Campaigns',
        summary: 'Volunteer campaigns to clean natural sites and reduce waste.',
        imageAlt: 'Volunteers collecting litter in a rocky valley',
      },
    },
  },
  {
    id: 'workshops',
    category: 'workshops',
    image: images.workshop,
    copy: {
      ar: {
        title: 'ورش التوعية البيئية',
        summary: 'ورش تفاعلية تحوّل الوعي البيئي إلى ممارسات يومية.',
        imageAlt: 'ورشة توعية بيئية في الهواء الطلق تحت شجرة',
      },
      en: {
        title: 'Environmental Awareness Workshops',
        summary: 'Interactive workshops that turn environmental awareness into everyday practice.',
        imageAlt: 'An outdoor environmental awareness workshop under a tree',
      },
    },
  },
  {
    id: 'art',
    category: 'art',
    image: images.art,
    copy: {
      ar: {
        title: 'الفن والبيئة',
        summary: 'أنشطة فنية تستلهم الطبيعة وتعبّر عنها.',
        imageAlt: 'يد ترسم ورقة سنديان بالألوان المائية',
      },
      en: {
        title: 'Art & Environment',
        summary: 'Art activities inspired by nature and expressing it.',
        imageAlt: 'A hand painting an oak leaf in watercolour',
      },
    },
  },
  {
    id: 'community',
    category: 'community',
    image: images.heroOak,
    copy: {
      ar: {
        title: 'الأنشطة المجتمعية والاجتماعية',
        summary: 'أنشطة تجمع الناس حول المسؤولية البيئية والعمل المشترك.',
        imageAlt: 'غابة سنديان أردنية عند شروق الشمس',
      },
      en: {
        title: 'Community & Social Activities',
        summary:
          'Activities that bring people together around environmental responsibility and shared action.',
        imageAlt: 'A Jordanian oak forest at sunrise',
      },
    },
  },
]

export function filterActivities(
  list: readonly Activity[],
  category: ActivityCategory | null,
): readonly Activity[] {
  return category ? list.filter((a) => a.category === category) : list
}
