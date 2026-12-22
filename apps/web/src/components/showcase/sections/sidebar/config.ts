import type {
  SidebarCollapsible,
  SidebarSide,
  SidebarVariant,
} from "@/components/showcase/sections/sidebar/types"

const variantOptions: readonly { label: string; value: SidebarVariant }[] = [
  { label: "Default", value: "sidebar" },
  { label: "Floating", value: "floating" },
  { label: "Inset", value: "inset" },
]
const sideOptions: readonly { label: string; value: SidebarSide }[] = [
  { label: "Left", value: "left" },
  { label: "Right", value: "right" },
]
const collapsibleOptions: readonly { label: string; value: SidebarCollapsible }[] = [
  { label: "Icon", value: "icon" },
  { label: "Offcanvas", value: "offcanvas" },
  { label: "None", value: "none" },
]

export { collapsibleOptions, sideOptions, variantOptions }
