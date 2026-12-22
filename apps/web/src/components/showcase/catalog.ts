import type { ComponentType } from "react"

import { AlertSection } from "./sections/alert"
import { AvatarSection } from "./sections/avatar"
import { BadgeSection } from "./sections/badge"
import { ButtonSection } from "./sections/button"
import { CardSection } from "./sections/card"
import { CheckboxSection } from "./sections/checkbox"
import { DialogSection } from "./sections/dialog"
import { DropdownMenuSection } from "./sections/dropdown-menu"
import { EmptySection } from "./sections/empty"
import { InputSection } from "./sections/input"
import { ItemSection } from "./sections/item"
import { ProgressSection } from "./sections/progress"
import { SelectSection } from "./sections/select"
import { SeparatorSection } from "./sections/separator"
import { SheetSection } from "./sections/sheet"
import { SidebarSection } from "./sections/sidebar"
import { SkeletonSection } from "./sections/skeleton"
import { SliderSection } from "./sections/slider"
import { SpinnerSection } from "./sections/spinner"
import { SwitchSection } from "./sections/switch"
import { TabsSection } from "./sections/tabs"
import { TextareaSection } from "./sections/textarea"
import { ToastSection } from "./sections/toast"
import { TooltipSection } from "./sections/tooltip"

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
