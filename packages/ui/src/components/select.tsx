import type { PartProps } from "@ui-sdk/react/primitive"

import {
  Select as SelectPrimitive,
  SelectContent as SelectContentPrimitive,
  SelectEmpty as SelectEmptyPrimitive,
  SelectGroup as SelectGroupPrimitive,
  SelectGroupLabel as SelectGroupLabelPrimitive,
  SelectItem as SelectItemPrimitive,
  SelectItemIndicator as SelectItemIndicatorPrimitive,
  SelectItemText as SelectItemTextPrimitive,
  SelectLabel as SelectLabelPrimitive,
  SelectList as SelectListPrimitive,
  SelectSeparator as SelectSeparatorPrimitive,
  SelectTrigger as SelectTriggerPrimitive,
  SelectValue as SelectValuePrimitive,
  type SelectItemProps as SelectItemDataProps,
  type SelectItemState,
  type SelectProps as SelectPrimitiveProps,
} from "@ui-sdk/react/select"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
import * as React from "react"

import type { WithClassName } from "#lib/props"

import { cn } from "#lib/utils"

const popupMotion =
  "origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none"

const contentLayout =
  "z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none"

const itemLayout =
  "relative flex min-h-8 cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-highlighted:[&>svg:not([class*='text-'])]:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&>svg:not([class*='text-'])]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

type SelectProps<T = string, Multiple extends boolean | undefined = false> = SelectPrimitiveProps<
  T,
  Multiple
>

type SelectContentProps = WithClassName<React.ComponentProps<typeof SelectContentPrimitive>>

function renderSelectContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  className,
  ...props
}: SelectContentProps) {
  return (
    <SelectContentPrimitive
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      className={cn(contentLayout, popupMotion, className)}
      {...props}
    />
  )
}

function SelectContent(props: SelectContentProps) {
  return renderSelectContent(props)
}

function transformSelectChildren(children: React.ReactNode): {
  children: React.ReactNode
  hasContent: boolean
} {
  let hasContent = false
  const mapped = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) {
      return child
    }
    if (React.isValidElement<SelectContentProps>(child) && child.type === SelectContent) {
      hasContent = true
      return renderSelectContent(child.props)
    }
    if (child.type === SelectContentPrimitive) {
      hasContent = true
      return child
    }
    if (
      React.isValidElement<{ children?: React.ReactNode }>(child) &&
      child.type === React.Fragment
    ) {
      const nested = transformSelectChildren(child.props.children)
      hasContent ||= nested.hasContent
      return React.cloneElement(child, undefined, nested.children)
    }
    return child
  })
  return { children: mapped, hasContent }
}

function Select<T = string, Multiple extends boolean | undefined = false>(
  props: SelectProps<T, Multiple>,
) {
  const transformed = transformSelectChildren(props.children)
  const content =
    props.items && !transformed.hasContent ? (
      <>
        {transformed.children}
        {renderSelectContent({})}
      </>
    ) : (
      transformed.children
    )
  return <SelectPrimitive<T, Multiple> {...props}>{content}</SelectPrimitive>
}

type SelectTriggerProps = WithClassName<
  Omit<React.ComponentProps<typeof SelectTriggerPrimitive>, "children">
> & {
  children?: React.ReactNode
}

function SelectTrigger({ className, children, ...props }: SelectTriggerProps) {
  return (
    <SelectTriggerPrimitive
      className={cn(
        "flex h-8 w-full items-center justify-between gap-2 rounded-lg border border-input bg-transparent px-2.5 text-base whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 pointer-fine:text-sm data-placeholder:text-muted-foreground motion-reduce:transition-none dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children ?? <SelectValue />}
      <ChevronDownIcon aria-hidden="true" className="size-4 text-muted-foreground" />
    </SelectTriggerPrimitive>
  )
}

type SelectValueProps = WithClassName<React.ComponentProps<typeof SelectValuePrimitive>>

function SelectValue({ className, ...props }: SelectValueProps) {
  return (
    <SelectValuePrimitive
      className={cn("line-clamp-1 flex items-center gap-2 text-left", className)}
      {...props}
    />
  )
}

type SelectListProps = WithClassName<React.ComponentProps<typeof SelectListPrimitive>>

function SelectList({ className, ...props }: SelectListProps) {
  return <SelectListPrimitive className={cn("flex flex-col", className)} {...props} />
}

type SelectItemProps<T = string> = WithClassName<
  Omit<PartProps<"div", SelectItemState>, "value" | "defaultValue" | "onChange" | "onSelect"> &
    SelectItemDataProps<T>
>

function SelectItem<T = string>({ className, ...props }: SelectItemProps<T>) {
  return <SelectItemPrimitive className={cn(itemLayout, className)} {...props} />
}

type SelectItemTextProps = WithClassName<React.ComponentProps<typeof SelectItemTextPrimitive>>

function SelectItemText({ className, ...props }: SelectItemTextProps) {
  return (
    <SelectItemTextPrimitive
      className={cn(
        "flex-1 truncate [&_mark]:bg-transparent [&_mark]:font-medium [&_mark]:text-foreground",
        className,
      )}
      {...props}
    />
  )
}

type SelectItemIndicatorProps = WithClassName<
  Omit<React.ComponentProps<typeof SelectItemIndicatorPrimitive>, "children">
> & {
  children?: React.ReactNode
}

function SelectItemIndicator({ className, children, ...props }: SelectItemIndicatorProps) {
  return (
    <SelectItemIndicatorPrimitive
      className={cn("ml-auto flex size-3.5 items-center justify-center", className)}
      {...props}
    >
      {children ?? <CheckIcon aria-hidden="true" />}
    </SelectItemIndicatorPrimitive>
  )
}

type SelectGroupProps = WithClassName<React.ComponentProps<typeof SelectGroupPrimitive>>

function SelectGroup({ className, ...props }: SelectGroupProps) {
  return <SelectGroupPrimitive className={cn("py-0.5", className)} {...props} />
}

type SelectGroupLabelProps = WithClassName<React.ComponentProps<typeof SelectGroupLabelPrimitive>>

function SelectGroupLabel({ className, ...props }: SelectGroupLabelProps) {
  return (
    <SelectGroupLabelPrimitive
      className={cn("px-2 py-1 text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  )
}

type SelectLabelProps = WithClassName<React.ComponentProps<typeof SelectLabelPrimitive>>

function SelectLabel({ className, ...props }: SelectLabelProps) {
  return (
    <SelectLabelPrimitive
      className={cn("text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  )
}

type SelectSeparatorProps = WithClassName<React.ComponentProps<typeof SelectSeparatorPrimitive>>

function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <SelectSeparatorPrimitive className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
  )
}

type SelectEmptyProps = WithClassName<React.ComponentProps<typeof SelectEmptyPrimitive>>

function SelectEmpty({ className, ...props }: SelectEmptyProps) {
  return (
    <SelectEmptyPrimitive
      className={cn("py-2 text-center text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectList,
  SelectItem,
  SelectItemText,
  SelectItemIndicator,
  SelectGroup,
  SelectGroupLabel,
  SelectLabel,
  SelectSeparator,
  SelectEmpty,
}
export type {
  SelectProps,
  SelectTriggerProps,
  SelectValueProps,
  SelectContentProps,
  SelectListProps,
  SelectItemProps,
  SelectItemTextProps,
  SelectItemIndicatorProps,
  SelectGroupProps,
  SelectGroupLabelProps,
  SelectLabelProps,
  SelectSeparatorProps,
  SelectEmptyProps,
}
