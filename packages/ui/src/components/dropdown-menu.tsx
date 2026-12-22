import {
  Menu as MenuPrimitive,
  MenuCheckboxItem as MenuCheckboxItemPrimitive,
  MenuContent as MenuContentPrimitive,
  MenuGroup as MenuGroupPrimitive,
  MenuGroupLabel as MenuGroupLabelPrimitive,
  MenuItem as MenuItemPrimitive,
  MenuItemIndicator as MenuItemIndicatorPrimitive,
  MenuRadioGroup as MenuRadioGroupPrimitive,
  MenuRadioItem as MenuRadioItemPrimitive,
  MenuSeparator as MenuSeparatorPrimitive,
  MenuSub as MenuSubPrimitive,
  MenuSubContent as MenuSubContentPrimitive,
  MenuSubTrigger as MenuSubTriggerPrimitive,
  MenuTrigger as MenuTriggerPrimitive,
} from "@ui-sdk/react/menu"
import { CheckIcon, ChevronRightIcon } from "lucide-react"
import * as React from "react"

import type { WithClassName } from "#lib/props"

import { cn } from "#lib/utils"

const popupMotion =
  "origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none"

const itemLayout =
  "group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

const checkableItemLayout =
  "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

type DropdownMenuProps = React.ComponentProps<typeof MenuPrimitive>

function DropdownMenu(props: DropdownMenuProps) {
  return <MenuPrimitive {...props} />
}

type DropdownMenuTriggerProps = React.ComponentProps<typeof MenuTriggerPrimitive>

function DropdownMenuTrigger(props: DropdownMenuTriggerProps) {
  return <MenuTriggerPrimitive {...props} />
}

type DropdownMenuContentProps = WithClassName<React.ComponentProps<typeof MenuContentPrimitive>>

function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  className,
  ...props
}: DropdownMenuContentProps) {
  return (
    <MenuContentPrimitive
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      className={cn(
        "z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none",
        popupMotion,
        className,
      )}
      {...props}
    />
  )
}

type DropdownMenuGroupProps = React.ComponentProps<typeof MenuGroupPrimitive>

function DropdownMenuGroup(props: DropdownMenuGroupProps) {
  return <MenuGroupPrimitive {...props} />
}

type DropdownMenuLabelProps = WithClassName<
  React.ComponentProps<typeof MenuGroupLabelPrimitive>
> & { inset?: boolean }

function DropdownMenuLabel({ className, inset, ...props }: DropdownMenuLabelProps) {
  return (
    <MenuGroupLabelPrimitive
      data-inset={inset}
      className={cn(
        "px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7",
        className,
      )}
      {...props}
    />
  )
}

type DropdownMenuItemProps = WithClassName<React.ComponentProps<typeof MenuItemPrimitive>> & {
  inset?: boolean
}

function DropdownMenuItem({ className, inset, ...props }: DropdownMenuItemProps) {
  return (
    <MenuItemPrimitive
      data-inset={inset}
      className={cn(
        itemLayout,
        "data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:pl-7 data-destructive:text-destructive data-destructive:data-highlighted:bg-destructive/10 data-destructive:data-highlighted:text-destructive dark:data-destructive:data-highlighted:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 data-pending:opacity-50 data-destructive:*:[svg]:text-destructive **:data-[slot=menu-shortcut]:ml-auto **:data-[slot=menu-shortcut]:text-xs **:data-[slot=menu-shortcut]:tracking-widest **:data-[slot=menu-shortcut]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  )
}

function DropdownMenuIndicator() {
  return (
    <MenuItemIndicatorPrimitive
      keepMounted
      className="pointer-events-none absolute right-2 flex items-center justify-center data-unchecked:invisible"
    >
      <CheckIcon />
    </MenuItemIndicatorPrimitive>
  )
}

type DropdownMenuCheckboxItemProps = Omit<
  WithClassName<React.ComponentProps<typeof MenuCheckboxItemPrimitive>>,
  "children"
> & {
  children?: React.ReactNode
  inset?: boolean
}

function DropdownMenuCheckboxItem({
  className,
  children,
  inset,
  ...props
}: DropdownMenuCheckboxItemProps) {
  return (
    <MenuCheckboxItemPrimitive
      data-inset={inset}
      className={cn(
        checkableItemLayout,
        "data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <DropdownMenuIndicator />
      {children}
    </MenuCheckboxItemPrimitive>
  )
}

type DropdownMenuRadioGroupProps = WithClassName<
  React.ComponentProps<typeof MenuRadioGroupPrimitive>
>

function DropdownMenuRadioGroup({ className, ...props }: DropdownMenuRadioGroupProps) {
  return <MenuRadioGroupPrimitive className={className} {...props} />
}

type DropdownMenuRadioItemProps = Omit<
  WithClassName<React.ComponentProps<typeof MenuRadioItemPrimitive>>,
  "children"
> & {
  children?: React.ReactNode
  inset?: boolean
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: DropdownMenuRadioItemProps) {
  return (
    <MenuRadioItemPrimitive
      data-inset={inset}
      className={cn(
        checkableItemLayout,
        "data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <DropdownMenuIndicator />
      {children}
    </MenuRadioItemPrimitive>
  )
}

type DropdownMenuSeparatorProps = WithClassName<React.ComponentProps<typeof MenuSeparatorPrimitive>>

function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps) {
  return (
    <MenuSeparatorPrimitive className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
  )
}

type DropdownMenuShortcutProps = WithClassName<React.ComponentProps<"span">>

function DropdownMenuShortcut({ className, ...props }: DropdownMenuShortcutProps) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-data-[highlighted]/dropdown-menu-item:text-accent-foreground",
        className,
      )}
      {...props}
    />
  )
}

type DropdownMenuSubProps = React.ComponentProps<typeof MenuSubPrimitive>

function DropdownMenuSub(props: DropdownMenuSubProps) {
  return <MenuSubPrimitive {...props} />
}

type DropdownMenuSubTriggerProps = Omit<
  WithClassName<React.ComponentProps<typeof MenuSubTriggerPrimitive>>,
  "children"
> & {
  children?: React.ReactNode
  inset?: boolean
}

function DropdownMenuSubTrigger({
  className,
  children,
  inset,
  ...props
}: DropdownMenuSubTriggerProps) {
  return (
    <MenuSubTriggerPrimitive
      data-inset={inset}
      className={cn(
        itemLayout,
        "focus:bg-accent focus:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" aria-hidden="true" />
    </MenuSubTriggerPrimitive>
  )
}

type DropdownMenuSubContentProps = WithClassName<
  React.ComponentProps<typeof MenuSubContentPrimitive>
>

function DropdownMenuSubContent({
  align = "start",
  alignOffset = -3,
  side = "right",
  sideOffset = 0,
  className,
  ...props
}: DropdownMenuSubContentProps) {
  return (
    <MenuSubContentPrimitive
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      className={cn(
        "z-50 w-auto min-w-[96px] rounded-lg bg-popover p-1 text-popover-foreground shadow-lg ring-1 ring-foreground/10 outline-none",
        popupMotion,
        className,
      )}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}
export type {
  DropdownMenuProps,
  DropdownMenuTriggerProps,
  DropdownMenuContentProps,
  DropdownMenuGroupProps,
  DropdownMenuLabelProps,
  DropdownMenuItemProps,
  DropdownMenuCheckboxItemProps,
  DropdownMenuRadioGroupProps,
  DropdownMenuRadioItemProps,
  DropdownMenuSeparatorProps,
  DropdownMenuShortcutProps,
  DropdownMenuSubProps,
  DropdownMenuSubTriggerProps,
  DropdownMenuSubContentProps,
}
