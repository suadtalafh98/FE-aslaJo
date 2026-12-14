import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui'

import { useActivitiesView, visibleTabs } from '../hooks/use-activities-view'
import { ActivitiesBrowser } from './activities-browser'
import { FieldSessions } from './field-sessions'

const content = {
  ar: {
    tabsLabel: 'أقسام الأنشطة',
    activities: 'الأنشطة والمبادرات',
    sessions: 'جلسات التوعية والندوات',
  },
  en: {
    tabsLabel: 'Activity sections',
    activities: 'Activities & Initiatives',
    sessions: 'Awareness Sessions & Seminars',
  },
} satisfies Localized<{
  tabsLabel: string
  activities: string
  sessions: string
}>

/**
 * The activities page body: the category archive and the awareness-sessions gallery
 * as two tabs. The active tab lives in the URL (?tab=sessions) so it can be shared.
 */
export function ActivitiesTabs() {
  const t = useCopy(content)
  const { dir } = useLocale()
  const { tab, setTab } = useActivitiesView()

  return (
    <Tabs value={tab} onValueChange={setTab} dir={dir} className="grid gap-10">
      {/* A lone tab is just a label: show the tab bar only when there is a choice. */}
      {visibleTabs.length > 1 && (
        <TabsList aria-label={t.tabsLabel}>
          {visibleTabs.map((value) => (
            <TabsTrigger key={value} value={value}>
              {t[value]}
            </TabsTrigger>
          ))}
        </TabsList>
      )}

      {visibleTabs.includes('activities') && (
        <TabsContent value="activities">
          <ActivitiesBrowser />
        </TabsContent>
      )}

      <TabsContent value="sessions" className="grid gap-10">
        <FieldSessions headingLevel="h2" />
      </TabsContent>
    </Tabs>
  )
}
