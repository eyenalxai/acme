import {
  Tabs as TabsPrimitive,
  TabsIndicator as TabsIndicatorPrimitive,
  TabsList as TabsListPrimitive,
  TabsPanel as TabsPanelPrimitive,
  TabsTab as TabsTabPrimitive,
  TabsTabIcon as TabsTabIconPrimitive,
} from "@ui-sdk/react/tabs"
import * as React from "react"

import type { WithClassName } from "#lib/props"

import { cn } from "#lib/utils"

type TabsProps = React.ComponentProps<typeof TabsPrimitive>

function Tabs(props: TabsProps) {
  return <TabsPrimitive {...props} />
}

type TabsListProps = WithClassName<React.ComponentProps<typeof TabsListPrimitive>>

function TabsList({ className, ...props }: TabsListProps) {
  return (
    <TabsListPrimitive
      className={cn(
        "relative isolate inline-flex w-fit items-center gap-1 rounded-lg bg-muted p-1 text-muted-foreground data-vertical:flex-col data-vertical:items-stretch",
        className,
      )}
      {...props}
    />
  )
}

type TabsTabProps = WithClassName<React.ComponentProps<typeof TabsTabPrimitive>>

function TabsTab({ className, ...props }: TabsTabProps) {
  return (
    <TabsTabPrimitive
      className={cn(
        "relative z-10 inline-flex h-7 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors duration-150 outline-none select-none hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-selected:bg-background aria-selected:text-foreground aria-selected:shadow-sm data-disabled:opacity-50 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
}

type TabsPanelProps = WithClassName<React.ComponentProps<typeof TabsPanelPrimitive>>

function TabsPanel({ className, ...props }: TabsPanelProps) {
  return (
    <TabsPanelPrimitive
      className={cn(
        "mt-3 rounded-lg text-sm text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
      {...props}
    />
  )
}

type TabsIndicatorProps = WithClassName<React.ComponentProps<typeof TabsIndicatorPrimitive>>

function TabsIndicator({ className, ...props }: TabsIndicatorProps) {
  return (
    <TabsIndicatorPrimitive
      className={cn(
        "pointer-events-none invisible absolute top-(--active-tab-top) left-(--active-tab-left) z-0 h-(--active-tab-height) w-(--active-tab-width) rounded-md bg-background shadow-sm transition-[top,left,width,height] duration-200 ease-out data-visible:visible data-[activation-direction=none]:transition-none motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  )
}

type TabsTabIconProps = WithClassName<React.ComponentProps<typeof TabsTabIconPrimitive>>

function TabsTabIcon({ className, ...props }: TabsTabIconProps) {
  return (
    <TabsTabIconPrimitive
      className={cn("inline-flex shrink-0 items-center justify-center [&_svg]:size-4", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTab, TabsPanel, TabsIndicator, TabsTabIcon }
export type {
  TabsProps,
  TabsListProps,
  TabsTabProps,
  TabsPanelProps,
  TabsIndicatorProps,
  TabsTabIconProps,
}
