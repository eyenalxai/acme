import {
  Drawer as SheetPrimitive,
  DrawerBackdrop as SheetBackdropPrimitive,
  DrawerClose as SheetClosePrimitive,
  DrawerContent as SheetContentPrimitive,
  DrawerDescription as SheetDescriptionPrimitive,
  DrawerTitle as SheetTitlePrimitive,
  DrawerTrigger as SheetTriggerPrimitive,
  type DrawerProps,
} from "@ui-sdk/react/drawer"
import { XIcon } from "lucide-react"
import * as React from "react"

import type { WithClassName } from "@/lib/zujian/props"

import { buttonVariants } from "@/components/ui/zujian/button"
import { cn } from "@/lib/zujian/utils"

function Sheet({ side = "right", ...props }: DrawerProps) {
  return <SheetPrimitive side={side} {...props} />
}

type SheetTriggerProps = React.ComponentProps<typeof SheetTriggerPrimitive>

function SheetTrigger(props: SheetTriggerProps) {
  return <SheetTriggerPrimitive {...props} />
}

type SheetCloseProps = React.ComponentProps<typeof SheetClosePrimitive>

function SheetClose(props: SheetCloseProps) {
  return <SheetClosePrimitive {...props} />
}

type SheetContentProps = Omit<
  WithClassName<React.ComponentProps<typeof SheetContentPrimitive>>,
  "children"
> & {
  children?: React.ReactNode
  showCloseButton?: boolean
  backdropClassName?: string
}

function SheetContent({
  className,
  backdropClassName,
  children,
  showCloseButton = true,
  initialFocus = "content",
  ...props
}: SheetContentProps) {
  return (
    <>
      <SheetBackdropPrimitive
        className={cn(
          "fixed inset-0 z-50 bg-black/10 supports-backdrop-filter:backdrop-blur-xs",
          backdropClassName,
        )}
      />
      <SheetContentPrimitive
        initialFocus={initialFocus}
        className={cn(
          "z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg outline-none data-[side=bottom]:h-auto data-[side=bottom]:w-full data-[side=bottom]:border-t data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:sm:max-w-sm data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:sm:max-w-sm data-[side=top]:h-auto data-[side=top]:w-full data-[side=top]:border-b",
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetClosePrimitive
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon-sm" }),
              "absolute top-3 right-3 text-muted-foreground",
            )}
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </SheetClosePrimitive>
        )}
      </SheetContentPrimitive>
    </>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-0.5 p-4", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  )
}

type SheetTitleProps = WithClassName<React.ComponentProps<typeof SheetTitlePrimitive>>

function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <SheetTitlePrimitive
      className={cn("text-base leading-snug font-medium text-foreground", className)}
      {...props}
    />
  )
}

type SheetDescriptionProps = WithClassName<React.ComponentProps<typeof SheetDescriptionPrimitive>>

function SheetDescription({ className, ...props }: SheetDescriptionProps) {
  return (
    <SheetDescriptionPrimitive
      className={cn("text-sm leading-normal text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
export type {
  SheetTriggerProps,
  SheetCloseProps,
  SheetContentProps,
  SheetTitleProps,
  SheetDescriptionProps,
}
