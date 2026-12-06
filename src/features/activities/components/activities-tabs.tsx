import { useCopy, useLocale, type Localized } from '@/shared/i18n'
import { Tabs, TabsContent, TabsList, TabsTrigger, Text } from '@/shared/ui'

import { useActivitiesView, visibleTabs } from '../hooks/use-activities-view'
import { ActivitiesBrowser } from './activities-browser'
import { FieldSessions } from './field-sessions'

const content = {
  ar: {
    tabsLabel: 'أقسام الأنشطة',
    activities: 'الأنشطة والمبادرات',
    sessions: 'جلسات التوعية والندوات',
    sessionsIntro:
      'جلسات توعوية وندوات حوارية عقدناها مع المجتمعات المحلية. اختر المحافظة لعرض صورها.',
  },
  en: {
    tabsLabel: 'Activity sections',
    activities: 'Activities & Initiatives',
    sessions: 'Awareness Sessions & Seminars',
    sessionsIntro:
      'Awareness sessions and dialogue seminars we held with local communities. Pick a governorate to see its photos.',
  },
} satisfies Localized<{
  tabsLabel: string
  activities: string
  sessions: string
  sessionsIntro: string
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
      <TabsList aria-label={t.tabsLabel}>
        {visibleTabs.map((value) => (
          <TabsTrigger key={value} value={value}>
            {t[value]}
          </TabsTrigger>
        ))}
      </TabsList>

      {visibleTabs.includes('activities') && (
        <TabsContent value="activities">
          <ActivitiesBrowser />
        </TabsContent>
      )}

      <TabsContent value="sessions" className="grid gap-10">
        <Text variant="lead" tone="muted" className="max-w-2xl">
          {t.sessionsIntro}
        </Text>
        <FieldSessions headingLevel="h2" />
      </TabsContent>
    </Tabs>
  )
}
