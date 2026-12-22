import * as React from "react"

import type { WithClassName } from "#lib/props"

import { useAutoSize } from "#hooks/use-auto-height"
import { mergeRefs } from "#lib/refs"
import { cn } from "#lib/utils"

type AutoSizeProps = WithClassName<React.ComponentProps<"div">> & {
  animateWidth?: boolean
  animateHeight?: boolean
  innerClassName?: string
}

function AutoSize({
  animateWidth = false,
  animateHeight = true,
  className,
  innerClassName,
  children,
  ref,
  ...props
}: AutoSizeProps) {
  const { outerRef, innerRef } = useAutoSize<HTMLDivElement>({
    width: animateWidth,
    height: animateHeight,
  })

  return (
    <div
      ref={mergeRefs(ref, outerRef)}
      data-slot="auto-size"
      className={cn("min-w-0", animateWidth && "inline-flex", className)}
      {...props}
    >
      <div ref={innerRef} className={cn("min-w-0", innerClassName)}>
        {children}
      </div>
    </div>
  )
}

export { AutoSize }
export type { AutoSizeProps }
