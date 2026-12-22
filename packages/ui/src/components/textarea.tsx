import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea"
import * as React from "react"

import type { WithClassName } from "#lib/props"

import { cn } from "#lib/utils"

type TextareaProps = WithClassName<React.ComponentProps<typeof TextareaPrimitive>>

function Textarea({ className, ...props }: TextareaProps) {
  return (
    <TextareaPrimitive
      className={cn(
        "min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base leading-normal transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 pointer-fine:text-sm motion-reduce:transition-none dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
export type { TextareaProps }
