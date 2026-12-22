type SidebarVariant = "floating" | "inset" | "sidebar"
type SidebarSide = "left" | "right"
type SidebarCollapsible = "icon" | "none" | "offcanvas"
type ActivePage = "billing" | "home" | "notes" | "profile" | "settings" | "signed-out" | "view"

type SavedView = {
  id: string
  title: string
}

type Plan = "Free" | "Pro"

export type { ActivePage, Plan, SavedView, SidebarCollapsible, SidebarSide, SidebarVariant }
