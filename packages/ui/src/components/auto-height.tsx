import * as React from "react"

import { useAutoHeight } from "#hooks/use-auto-height"
import { mergeRefs } from "#lib/refs"
import { cn } from "#lib/utils"

type AutoHeightProps = React.ComponentProps<"div">

function AutoHeight({ className, ref, children, ...props }: AutoHeightProps) {
  const { outerRef, innerRef } = useAutoHeight<HTMLDivElement>()

  return (
    <div
      ref={mergeRefs(ref, outerRef)}
      data-slot="auto-height"
      className={cn("min-w-0", className)}
      {...props}
    >
      <div ref={innerRef}>{children}</div>
    </div>
  )
}

export { AutoHeight }
export type { AutoHeightProps }
