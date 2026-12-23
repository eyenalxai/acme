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

import "#components-css/tabs.css"
import { useAutoHeight } from "#hooks/use-auto-height"
import { cn } from "#lib/utils"

type TabsProps = React.ComponentProps<typeof TabsPrimitive>

function splitChildren(children: React.ReactNode): {
  content: React.ReactNode[]
  panels: React.ReactNode[]
} {
  const content: React.ReactNode[] = []
  const panels: React.ReactNode[] = []
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) {
      content.push(child)
      return
    }
    if (child.type === TabsPanel || child.type === TabsPanelPrimitive) {
      panels.push(child)
      return
    }
    if (child.type === React.Fragment) {
      const nested = splitChildren((child.props as { children?: React.ReactNode }).children)
      content.push(...nested.content)
      panels.push(...nested.panels)
      return
    }
    content.push(child)
  })
  return { content, panels }
}

function hasIndicator(children: React.ReactNode): boolean {
  let found = false
  React.Children.forEach(children, (child) => {
    if (found || !React.isValidElement(child)) {
      return
    }
    if (child.type === TabsIndicator || child.type === TabsIndicatorPrimitive) {
      found = true
      return
    }
    if (child.type === React.Fragment) {
      found = hasIndicator((child.props as { children?: React.ReactNode }).children)
    }
  })
  return found
}

function TabsPanels({ className, children, ...props }: React.ComponentProps<"div">) {
  const { outerRef, innerRef } = useAutoHeight<HTMLDivElement>()

  return (
    <div
      ref={outerRef}
      data-slot="tabs-panels"
      className={cn("relative mt-3", className)}
      {...props}
    >
      <div ref={innerRef} className="relative">
        {children}
      </div>
    </div>
  )
}

function Tabs({ children, ...props }: TabsProps) {
  if (typeof children === "function") {
    return <TabsPrimitive {...props}>{children}</TabsPrimitive>
  }

  const { content, panels } = splitChildren(children)

  return (
    <TabsPrimitive {...props}>
      {content}
      {panels.length > 0 ? <TabsPanels>{panels}</TabsPanels> : null}
    </TabsPrimitive>
  )
}

type TabsListProps = WithClassName<React.ComponentProps<typeof TabsListPrimitive>>

function TabsList({ className, children, ...props }: TabsListProps) {
  const listClassName = cn(
    "relative isolate inline-flex w-fit items-center gap-1 rounded-lg bg-muted p-1 text-muted-foreground data-vertical:flex-col data-vertical:items-stretch",
    className,
  )

  if (typeof children === "function") {
    return (
      <TabsListPrimitive className={listClassName} {...props}>
        {children}
      </TabsListPrimitive>
    )
  }

  return (
    <TabsListPrimitive className={listClassName} {...props}>
      {children}
      {hasIndicator(children) ? null : <TabsIndicator />}
    </TabsListPrimitive>
  )
}

type TabsTabProps = WithClassName<React.ComponentProps<typeof TabsTabPrimitive>>

function TabsTab({ className, ...props }: TabsTabProps) {
  return (
    <TabsTabPrimitive
      className={cn(
        "relative z-10 inline-flex h-7 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors duration-150 outline-none select-none hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-selected:text-foreground data-disabled:opacity-50 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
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
        "rounded-lg text-sm text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-[selected]:transition-[opacity,translate] data-[selected]:duration-200 data-[selected]:ease-out data-starting-style:translate-y-1 data-starting-style:opacity-0 motion-reduce:transition-none motion-reduce:data-starting-style:translate-y-0 motion-reduce:data-starting-style:opacity-100 data-[selected]:motion-reduce:transition-none",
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
