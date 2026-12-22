import type { PartProps } from "@ui-sdk/react/primitive"

import {
  Slider as SliderPrimitive,
  SliderControl as SliderControlPrimitive,
  SliderIndicator as SliderIndicatorPrimitive,
  SliderThumb as SliderThumbPrimitive,
  SliderTrack as SliderTrackPrimitive,
  SliderValue as SliderValuePrimitive,
  type SliderOptions,
  type SliderState,
} from "@ui-sdk/react/slider"
import * as React from "react"

import type { WithClassName } from "#lib/props"

import { AnimatedNumberText } from "#components/animated-number"
import { cn } from "#lib/utils"

type SliderProps<Value extends number | number[] = number | number[]> = WithClassName<
  SliderOptions<Value> &
    Omit<PartProps<"div", SliderState>, "defaultValue" | "onChange" | "onSelect">
>

function Slider<Value extends number | number[] = number | number[]>({
  className,
  ...props
}: SliderProps<Value>) {
  return <SliderPrimitive<Value> className={cn("flex flex-col gap-2", className)} {...props} />
}

type SliderControlProps = WithClassName<React.ComponentProps<typeof SliderControlPrimitive>>

function SliderControl({ className, ...props }: SliderControlProps) {
  return (
    <SliderControlPrimitive
      className={cn("relative flex h-5 w-full touch-none items-center select-none", className)}
      {...props}
    />
  )
}

type SliderTrackProps = WithClassName<React.ComponentProps<typeof SliderTrackPrimitive>>

function SliderTrack({ className, ...props }: SliderTrackProps) {
  return (
    <SliderTrackPrimitive
      className={cn("relative h-1.5 w-full grow rounded-full bg-muted", className)}
      {...props}
    />
  )
}

type SliderIndicatorProps = WithClassName<React.ComponentProps<typeof SliderIndicatorPrimitive>>

function SliderIndicator({ className, ...props }: SliderIndicatorProps) {
  return (
    <SliderIndicatorPrimitive
      className={cn(
        "absolute h-full rounded-full bg-primary transition-[inset-inline-start,width,bottom,height] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-dragging:transition-none motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  )
}

type SliderThumbProps = WithClassName<React.ComponentProps<typeof SliderThumbPrimitive>>

function SliderThumb({ className, ...props }: SliderThumbProps) {
  return (
    <SliderThumbPrimitive
      className={cn(
        "block size-4 rounded-full border border-primary bg-background shadow-sm transition-[inset-inline-start,inset-inline-end,bottom,translate,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none select-none has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50 data-dragging:transition-none data-disabled:pointer-events-none data-disabled:opacity-50 motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  )
}

type SliderValueProps = WithClassName<React.ComponentProps<typeof SliderValuePrimitive>>

function SliderValue({ className, children, ...props }: SliderValueProps) {
  return (
    <SliderValuePrimitive
      className={cn("text-sm text-muted-foreground tabular-nums", className)}
      {...props}
    >
      {children ??
        ((state) => {
          return <AnimatedNumberText text={state.text} duration={180} />
        })}
    </SliderValuePrimitive>
  )
}

export { Slider, SliderControl, SliderTrack, SliderIndicator, SliderThumb, SliderValue }
export type {
  SliderProps,
  SliderControlProps,
  SliderTrackProps,
  SliderIndicatorProps,
  SliderThumbProps,
  SliderValueProps,
}
