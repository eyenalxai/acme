import { Separator as SeparatorPrimitive } from "@ui-sdk/react/separator"
import * as React from "react"

import type { WithClassName } from "@/lib/zujian/props"

import { cn } from "@/lib/zujian/utils"

type SeparatorProps = WithClassName<React.ComponentProps<typeof SeparatorPrimitive>>

function Separator({ className, orientation = "horizontal", ...props }: SeparatorProps) {
  return (
    <SeparatorPrimitive
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        className,
      )}
      {...props}
    />
  )
}

export { Separator }
export type { SeparatorProps }
