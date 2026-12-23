import {
  Dialog as DialogPrimitive,
  DialogBackdrop as DialogBackdropPrimitive,
  DialogClose as DialogClosePrimitive,
  DialogContent as DialogContentPrimitive,
  DialogDescription as DialogDescriptionPrimitive,
  DialogTitle as DialogTitlePrimitive,
  DialogTrigger as DialogTriggerPrimitive,
} from "@ui-sdk/react/dialog"
import { XIcon } from "lucide-react"
import * as React from "react"

import type { WithClassName } from "#lib/props"

import { buttonVariants } from "#components/button"
import { cn } from "#lib/utils"

type DialogProps = React.ComponentProps<typeof DialogPrimitive>

function Dialog(props: DialogProps) {
  return <DialogPrimitive {...props} />
}

type DialogTriggerProps = React.ComponentProps<typeof DialogTriggerPrimitive>

function DialogTrigger(props: DialogTriggerProps) {
  return <DialogTriggerPrimitive {...props} />
}

type DialogBackdropProps = WithClassName<React.ComponentProps<typeof DialogBackdropPrimitive>>

function DialogBackdrop({ className, ...props }: DialogBackdropProps) {
  return (
    <DialogBackdropPrimitive
      className={cn(
        "fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 ease-out supports-backdrop-filter:backdrop-blur-xs data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  )
}

type DialogContentProps = Omit<
  WithClassName<React.ComponentProps<typeof DialogContentPrimitive>>,
  "children"
> & {
  children?: React.ReactNode
  showCloseButton?: boolean
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogContentProps) {
  return (
    <DialogContentPrimitive
      className={cn(
        "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] origin-center -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-6 text-sm text-popover-foreground shadow-lg ring-1 ring-foreground/10 outline-none transition-[opacity,scale] duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none sm:max-w-lg",
        className,
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogClosePrimitive
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon-sm" }),
            "absolute top-4 right-4 text-muted-foreground",
          )}
        >
          <XIcon />
          <span className="sr-only">Close</span>
        </DialogClosePrimitive>
      )}
    </DialogContentPrimitive>
  )
}

type DialogHeaderProps = React.ComponentProps<"div">

function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <div data-slot="dialog-header" className={cn("flex flex-col gap-1.5", className)} {...props} />
  )
}

type DialogFooterProps = React.ComponentProps<"div">

function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  )
}

type DialogTitleProps = WithClassName<React.ComponentProps<typeof DialogTitlePrimitive>>

function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogTitlePrimitive
      className={cn("text-base leading-snug font-medium text-foreground", className)}
      {...props}
    />
  )
}

type DialogDescriptionProps = WithClassName<React.ComponentProps<typeof DialogDescriptionPrimitive>>

function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <DialogDescriptionPrimitive
      className={cn("text-sm leading-normal text-muted-foreground", className)}
      {...props}
    />
  )
}

type DialogCloseProps = React.ComponentProps<typeof DialogClosePrimitive>

function DialogClose(props: DialogCloseProps) {
  return <DialogClosePrimitive {...props} />
}

export {
  Dialog,
  DialogTrigger,
  DialogBackdrop,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
}
export type {
  DialogProps,
  DialogTriggerProps,
  DialogBackdropProps,
  DialogContentProps,
  DialogHeaderProps,
  DialogFooterProps,
  DialogTitleProps,
  DialogDescriptionProps,
  DialogCloseProps,
}
