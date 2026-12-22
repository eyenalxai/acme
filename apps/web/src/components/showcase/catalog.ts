import type { ComponentType } from "react"

import { AlertSection } from "@/components/showcase/sections/alert"
import { AvatarSection } from "@/components/showcase/sections/avatar"
import { BadgeSection } from "@/components/showcase/sections/badge"
import { ButtonSection } from "@/components/showcase/sections/button"
import { CardSection } from "@/components/showcase/sections/card"
import { CheckboxSection } from "@/components/showcase/sections/checkbox"
import { DialogSection } from "@/components/showcase/sections/dialog"
import { DropdownMenuSection } from "@/components/showcase/sections/dropdown-menu"
import { EmptySection } from "@/components/showcase/sections/empty"
import { InputSection } from "@/components/showcase/sections/input"
import { ItemSection } from "@/components/showcase/sections/item"
import { ProgressSection } from "@/components/showcase/sections/progress"
import { SelectSection } from "@/components/showcase/sections/select"
import { SeparatorSection } from "@/components/showcase/sections/separator"
import { SheetSection } from "@/components/showcase/sections/sheet"
import { SidebarSection } from "@/components/showcase/sections/sidebar"
import { SkeletonSection } from "@/components/showcase/sections/skeleton"
import { SliderSection } from "@/components/showcase/sections/slider"
import { SpinnerSection } from "@/components/showcase/sections/spinner"
import { SwitchSection } from "@/components/showcase/sections/switch"
import { TabsSection } from "@/components/showcase/sections/tabs"
import { TextareaSection } from "@/components/showcase/sections/textarea"
import { ToastSection } from "@/components/showcase/sections/toast"
import { TooltipSection } from "@/components/showcase/sections/tooltip"

const showcaseComponents = [
  { id: "alert", label: "Alert", Section: AlertSection },
  { id: "avatar", label: "Avatar", Section: AvatarSection },
  { id: "badge", label: "Badge", Section: BadgeSection },
  { id: "button", label: "Button", Section: ButtonSection },
  { id: "card", label: "Card", Section: CardSection },
  { id: "checkbox", label: "Checkbox", Section: CheckboxSection },
  { id: "dialog", label: "Dialog", Section: DialogSection },
  { id: "dropdown-menu", label: "Dropdown menu", Section: DropdownMenuSection },
  { id: "empty", label: "Empty", Section: EmptySection },
  { id: "input", label: "Input", Section: InputSection },
  { id: "item", label: "Item", Section: ItemSection },
  { id: "progress", label: "Progress", Section: ProgressSection },
  { id: "select", label: "Select", Section: SelectSection },
  { id: "separator", label: "Separator", Section: SeparatorSection },
  { id: "sheet", label: "Sheet", Section: SheetSection },
  { id: "sidebar", label: "Sidebar", Section: SidebarSection },
  { id: "skeleton", label: "Skeleton", Section: SkeletonSection },
  { id: "slider", label: "Slider", Section: SliderSection },
  { id: "spinner", label: "Spinner", Section: SpinnerSection },
  { id: "switch", label: "Switch", Section: SwitchSection },
  { id: "tabs", label: "Tabs", Section: TabsSection },
  { id: "textarea", label: "Textarea", Section: TextareaSection },
  { id: "toast", label: "Toast", Section: ToastSection },
  { id: "tooltip", label: "Tooltip", Section: TooltipSection },
] as const satisfies readonly { id: string; label: string; Section: ComponentType }[]

type ShowcaseComponent = (typeof showcaseComponents)[number]
type ShowcaseComponentId = ShowcaseComponent["id"]

const findShowcaseComponent = (id: string): ShowcaseComponent | undefined =>
  showcaseComponents.find((component) => component.id === id)

export { findShowcaseComponent, showcaseComponents }
export type { ShowcaseComponent, ShowcaseComponentId }
