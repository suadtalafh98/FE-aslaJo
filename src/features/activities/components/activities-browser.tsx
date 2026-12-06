import { Link } from 'react-router'

import { useCopy, type Localized } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'

import { categorySearch, useCategoryFilter } from '../hooks/use-category-filter'
import {
  activities,
  activityCategories,
  categoryLabels,
  filterActivities,
  type ActivityCategory,
} from '../model/activities'
import { ActivityCard } from './activity-card'

/**
 * Category chips are hidden for now: the page leads with tabs instead. Flip to `true`
 * to bring them back. ?category= links (e.g. from the home page) still filter either way.
 */
const SHOW_CATEGORY_FILTERS = false

const content = {
  ar: {
    filtersLabel: 'تصفية الأنشطة حسب الفئة',
    all: 'الكل',
    showAll: 'عرض كل الأنشطة',
    featured: 'نشاط مميز',
    results: (n: number) => (n === 1 ? 'نشاط واحد' : `${n} أنشطة`),
  },
  en: {
    filtersLabel: 'Filter activities by category',
    all: 'All',
    showAll: 'Show all activities',
    featured: 'Featured',
    results: (n: number) => (n === 1 ? '1 activity' : `${n} activities`),
  },
} satisfies Localized<{
  filtersLabel: string
  all: string
  showAll: string
  featured: string
  results: (count: number) => string
}>

function FilterChip({
  category,
  selected,
  label,
}: {
  category: ActivityCategory | null
  selected: boolean
  label: string
}) {
  return (
    <li>
      <Link
        to={{ search: categorySearch(category) }}
        replace
        preventScrollReset
        aria-current={selected ? 'true' : undefined}
        className={cn(
          'inline-flex min-h-11 items-center rounded-full border px-5 text-label transition-colors duration-(--duration-fast)',
          selected
            ? 'border-primary bg-primary text-primary-foreground'
            : 'border-border-strong/50 text-foreground hover:border-border-strong hover:bg-muted',
        )}
      >
        {label}
      </Link>
    </li>
  )
}

/**
 * Activities archive with category filters. Filters are plain links that change the
 * URL (?category=…), so they work before JavaScript loads and every view is shareable.
 */
export function ActivitiesBrowser() {
  const t = useCopy(content)
  const labels = useCopy(categoryLabels)
  const selected = useCategoryFilter()
  const visible = filterActivities(activities, selected)
  const featured = selected ? undefined : visible.find((a) => a.featured)
  const rest = visible.filter((a) => a !== featured)

  return (
    <div className="grid gap-10">
      {SHOW_CATEGORY_FILTERS && (
        <nav aria-label={t.filtersLabel}>
          <ul className="flex flex-wrap gap-3">
            <FilterChip category={null} selected={selected === null} label={t.all} />
            {activityCategories.map((category) => (
              <FilterChip
                key={category}
                category={category}
                selected={selected === category}
                label={labels[category]}
              />
            ))}
          </ul>
        </nav>
      )}

      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <p aria-live="polite" className="text-label text-muted-foreground">
          {t.results(visible.length)}
        </p>
        {/* Without the chips, a filtered view (e.g. a home-page link) still needs a way out. */}
        {!SHOW_CATEGORY_FILTERS && selected && (
          <Link
            to={{ search: categorySearch(null) }}
            replace
            preventScrollReset
            className="text-label font-medium text-primary underline underline-offset-4 hover:no-underline"
          >
            {t.showAll}
          </Link>
        )}
      </div>

      {featured && (
        <section aria-label={t.featured} className="grid">
          <ActivityCard
            activity={featured}
            featured
            headingLevel="h2"
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="min-h-[28rem] lg:min-h-[36rem]"
          />
        </section>
      )}

      <ul className="grid gap-6 md:grid-cols-2">
        {rest.map((activity) => (
          <li key={activity.id} className="grid reveal">
            <ActivityCard
              activity={activity}
              headingLevel="h2"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="min-h-96"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
