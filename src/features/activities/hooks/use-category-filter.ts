import { useSearchParams } from 'react-router'

import { isActivityCategory, type ActivityCategory } from '../model/activities'

export const CATEGORY_PARAM = 'category'

/**
 * The selected category lives in the URL (?category=art): shareable, bookmarkable,
 * survives reload and works with the back button. Unknown values fall back to "all".
 */
export function useCategoryFilter(): ActivityCategory | null {
  const [searchParams] = useSearchParams()
  const value = searchParams.get(CATEGORY_PARAM)
  return isActivityCategory(value) ? value : null
}

/** Search string for a filter link; `null` clears the filter. */
export function categorySearch(category: ActivityCategory | null): string {
  return category ? `?${new URLSearchParams({ [CATEGORY_PARAM]: category })}` : ''
}
