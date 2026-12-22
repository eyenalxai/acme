import {
  Switch as SwitchPrimitive,
  SwitchThumb as SwitchThumbPrimitive,
} from "@ui-sdk/react/switch"
import * as React from "react"

import type { WithClassName } from "#lib/props"

import { cn } from "#lib/utils"

type SwitchProps = WithClassName<Omit<React.ComponentProps<typeof SwitchPrimitive>, "children">>

function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive
      className={cn(
        "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-input p-0.5 transition-colors duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-checked:bg-primary motion-reduce:transition-none dark:bg-input/80 dark:data-checked:bg-primary dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className,
      )}
      {...props}
    >
      <SwitchThumbPrimitive className="pointer-events-none block size-4 rounded-full bg-background shadow-sm ring-0 transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-checked:translate-x-4 motion-reduce:transition-none dark:bg-foreground dark:data-checked:bg-primary-foreground" />
    </SwitchPrimitive>
  )
}

export { Switch }
export type { SwitchProps }
