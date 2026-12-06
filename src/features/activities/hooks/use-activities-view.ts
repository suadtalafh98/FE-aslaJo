import { useSearchParams } from 'react-router'

import { isRegionId, type RegionId } from '../model/field-sessions'

export const TAB_PARAM = 'tab'
export const REGION_PARAM = 'region'

export const activitiesTabs = ['activities', 'sessions'] as const
export type ActivitiesTab = (typeof activitiesTabs)[number]

/**
 * Tabs shown on the activities page, in order; the first one is the default.
 * "activities" (the category archive) is hidden for now: add it back to show it again.
 */
export const visibleTabs: readonly ActivitiesTab[] = ['sessions']
const defaultTab = visibleTabs[0] ?? 'sessions'

function isVisibleTab(value: unknown): value is ActivitiesTab {
  return visibleTabs.includes(value as ActivitiesTab)
}

/**
 * Selected tab (?tab=…) and governorate (?region=aqaba) live in the URL, like the
 * category filter: shareable, reload-safe and back-button friendly. Unknown or hidden
 * values fall back to the default tab. The default tab needs no ?tab= at all.
 */
export function useActivitiesView() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tabValue = searchParams.get(TAB_PARAM)
  const regionValue = searchParams.get(REGION_PARAM)
  const tab: ActivitiesTab = isVisibleTab(tabValue) ? tabValue : defaultTab
  const region: RegionId | null = isRegionId(regionValue) ? regionValue : null

  const setTab = (next: string) => {
    if (!isVisibleTab(next)) return
    setSearchParams(next === defaultTab ? {} : { [TAB_PARAM]: next }, {
      replace: true,
      preventScrollReset: true,
    })
  }

  return { tab, region, setTab }
}

/** Search string for a governorate filter link on the sessions tab; `null` shows all. */
export function regionSearch(region: RegionId | null): string {
  const params = new URLSearchParams()
  if (defaultTab !== 'sessions') params.set(TAB_PARAM, 'sessions')
  if (region) params.set(REGION_PARAM, region)
  const search = params.toString()
  return search ? `?${search}` : ''
}
