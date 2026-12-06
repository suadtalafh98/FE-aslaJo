import type { ReactNode } from 'react'

import { HeadCollectorContext, type HeadCollector } from './head-collector'

export function HeadCollectorProvider({
  collector,
  children,
}: {
  collector: HeadCollector
  children: ReactNode
}) {
  return <HeadCollectorContext value={collector}>{children}</HeadCollectorContext>
}
