import {
  Tooltip as TooltipPrimitive,
  TooltipArrow as TooltipArrowPrimitive,
  TooltipContent as TooltipContentPrimitive,
  TooltipTrigger as TooltipTriggerPrimitive,
} from "@ui-sdk/react/tooltip"
import * as React from "react"

import type { WithClassName } from "@/lib/zujian/props"

import { cn } from "@/lib/zujian/utils"

type TooltipProps = React.ComponentProps<typeof TooltipPrimitive>

function Tooltip(props: TooltipProps) {
  return <TooltipPrimitive {...props} />
}

type TooltipTriggerProps = React.ComponentProps<typeof TooltipTriggerPrimitive>

function TooltipTrigger(props: TooltipTriggerProps) {
  return <TooltipTriggerPrimitive {...props} />
}

type TooltipContentProps = Omit<
  WithClassName<React.ComponentProps<typeof TooltipContentPrimitive>>,
  "children"
> & {
  children?: React.ReactNode
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipContentProps) {
  return (
    <TooltipContentPrimitive
      side={side}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      className={cn(
        "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background transition-[opacity,scale] duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none has-data-[slot=kbd]:pr-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm",
        className,
      )}
      {...props}
    >
      {children}
      <TooltipArrowPrimitive className="pointer-events-none absolute z-50 size-2.5 rotate-45 rounded-[2px] bg-foreground data-[side=top]:-bottom-[5px] data-[side=bottom]:-top-[5px] data-[side=left]:-right-[5px] data-[side=right]:-left-[5px]" />
    </TooltipContentPrimitive>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent }
export type { TooltipProps, TooltipTriggerProps, TooltipContentProps }
