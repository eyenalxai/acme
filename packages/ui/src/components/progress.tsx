import {
  Progress as ProgressPrimitive,
  ProgressIndicator as ProgressIndicatorPrimitive,
  ProgressLabel as ProgressLabelPrimitive,
  ProgressTrack as ProgressTrackPrimitive,
  ProgressValue as ProgressValuePrimitive,
} from "@ui-sdk/react/progress"
import * as React from "react"

import type { WithClassName } from "#lib/props"

import { AnimatedNumberText } from "#components/animated-number"
import { cn } from "#lib/utils"

type ProgressProps = WithClassName<React.ComponentProps<typeof ProgressPrimitive>>

function Progress({ className, ...props }: ProgressProps) {
  return <ProgressPrimitive className={cn("flex w-full flex-col gap-2", className)} {...props} />
}

type ProgressTrackProps = WithClassName<React.ComponentProps<typeof ProgressTrackPrimitive>>

function ProgressTrack({ className, ...props }: ProgressTrackProps) {
  return (
    <ProgressTrackPrimitive
      className={cn("h-2 w-full overflow-hidden rounded-full bg-muted", className)}
      {...props}
    />
  )
}

type ProgressIndicatorProps = WithClassName<React.ComponentProps<typeof ProgressIndicatorPrimitive>>

function ProgressIndicator({ className, ...props }: ProgressIndicatorProps) {
  return (
    <ProgressIndicatorPrimitive
      className={cn(
        "h-full w-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  )
}

type ProgressLabelProps = WithClassName<React.ComponentProps<typeof ProgressLabelPrimitive>>

function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return (
    <ProgressLabelPrimitive
      className={cn("text-xs font-medium text-foreground", className)}
      {...props}
    />
  )
}

type ProgressValueProps = WithClassName<React.ComponentProps<typeof ProgressValuePrimitive>>

function ProgressValue({ className, children, ...props }: ProgressValueProps) {
  return (
    <ProgressValuePrimitive
      className={cn("text-sm text-muted-foreground tabular-nums", className)}
      {...props}
    >
      {children ??
        ((state) => {
          return <AnimatedNumberText text={state.text} duration={300} />
        })}
    </ProgressValuePrimitive>
  )
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue }
export type {
  ProgressProps,
  ProgressTrackProps,
  ProgressIndicatorProps,
  ProgressLabelProps,
  ProgressValueProps,
}
