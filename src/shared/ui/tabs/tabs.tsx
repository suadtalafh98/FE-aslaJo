import { Tabs as TabsPrimitive } from 'radix-ui'
import type { ComponentProps } from 'react'

import { cn } from '@/shared/lib/cn'

/**
 * Accessible tabs built on Radix: roving focus, arrow keys (RTL-aware via `dir`)
 * and tab/tabpanel aria wiring are handled for us.
 *
 * <Tabs value={tab} onValueChange={setTab} dir={dir}>
 *   <TabsList aria-label="…"><TabsTrigger value="a">A</TabsTrigger>…</TabsList>
 *   <TabsContent value="a">…</TabsContent>
 * </Tabs>
 */
export const Tabs = TabsPrimitive.Root

export function TabsList({ className, ...props }: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn(
        'flex [scrollbar-width:none] gap-2 overflow-x-auto overflow-y-hidden shadow-[inset_0_-1px_0_var(--color-border)]',
        className,
      )}
      {...props}
    />
  )
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        'inline-flex min-h-12 shrink-0 cursor-pointer items-center gap-2 border-b-2 border-transparent px-4 text-body font-medium whitespace-nowrap text-muted-foreground',
        'transition-colors duration-(--duration-fast) hover:text-foreground',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        'data-[state=active]:border-primary data-[state=active]:text-foreground',
        className,
      )}
      {...props}
    />
  )
}

export function TabsContent({ className, ...props }: ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={cn(
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring',
        className,
      )}
      {...props}
    />
  )
}
