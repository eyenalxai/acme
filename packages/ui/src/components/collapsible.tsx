import * as React from "react"

import { cn } from "#lib/utils"

type CollapsibleOrientation = "horizontal" | "vertical"

type CollapsibleProps = React.ComponentProps<"div"> & {
  open: boolean
  orientation?: CollapsibleOrientation
}

const CollapsibleContext = React.createContext<{
  open: boolean
  orientation: CollapsibleOrientation
}>({
  open: false,
  orientation: "vertical",
})

function Collapsible({ open, orientation = "vertical", className, ...props }: CollapsibleProps) {
  const value = React.useMemo(() => ({ open, orientation }), [open, orientation])

  return (
    <CollapsibleContext.Provider value={value}>
      <div
        data-slot="collapsible"
        data-open={open ? "" : undefined}
        className={cn("contents", className)}
        {...props}
      />
    </CollapsibleContext.Provider>
  )
}

type CollapsiblePanelProps = React.ComponentProps<"div">

function CollapsiblePanel({ className, children, ...props }: CollapsiblePanelProps) {
  const { open, orientation } = React.useContext(CollapsibleContext)

  return (
    <div
      data-slot="collapsible-panel"
      data-open={open ? "" : undefined}
      aria-hidden={open ? undefined : true}
      inert={!open}
      className={cn(
        "grid opacity-0 transition-[grid-template-rows,grid-template-columns,opacity] duration-200 ease-out data-open:opacity-100 motion-reduce:transition-none",
        orientation === "horizontal"
          ? "grid-cols-[0fr] data-open:grid-cols-[1fr]"
          : "grid-rows-[0fr] data-open:grid-rows-[1fr]",
        className,
      )}
      {...props}
    >
      <div className="min-h-0 min-w-0 overflow-hidden">{children}</div>
    </div>
  )
}

export { Collapsible, CollapsiblePanel }
export type { CollapsibleOrientation, CollapsibleProps, CollapsiblePanelProps }
