import { Button } from "@acme/ui/components/button"
import { Separator } from "@acme/ui/components/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@acme/ui/components/sidebar"
import { cn } from "@acme/ui/lib/utils"
import {
  ClockIcon,
  HouseIcon,
  MoreHorizontalIcon,
  PlusIcon,
  SettingsIcon,
  StickyNoteIcon,
  UserIcon,
} from "lucide-react"
import { useState, useSyncExternalStore } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

type SidebarVariant = "floating" | "inset" | "sidebar"
type SidebarSide = "left" | "right"
type SidebarCollapsible = "icon" | "none" | "offcanvas"

const variantOptions: readonly { label: string; value: SidebarVariant }[] = [
  { label: "Sidebar", value: "sidebar" },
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

const subscribe = () => () => true
const getClientSnapshot = () => true
const getServerSnapshot = () => false

const LoadingMenuDemo = () => {
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot)

  if (!mounted) {
    return <div className="h-12 w-56" aria-hidden="true" />
  }

  return (
    <SidebarMenu className="w-56 rounded-lg bg-sidebar p-2 text-sidebar-foreground ring-1 ring-sidebar-border">
      <SidebarMenuItem>
        <SidebarMenuSkeleton showIcon />
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

const SidebarSection = () => {
  const [open, setOpen] = useState(true)
  const [active, setActive] = useState("home")
  const [variant, setVariant] = useState<SidebarVariant>("inset")
  const [side, setSide] = useState<SidebarSide>("left")
  const [collapsible, setCollapsible] = useState<SidebarCollapsible>("icon")

  return (
    <ShowcaseSection
      id="sidebar"
      title="Sidebar"
      module="components/sidebar.tsx"
      description="A collapsible navigation frame with an icon rail, tooltips, nested links and a sheet presentation on narrow screens."
    >
      <Demo label="Configuration" className="gap-2">
        <fieldset className="flex flex-wrap items-center gap-1 border-0 p-0">
          <legend className="sr-only">Variant</legend>
          {variantOptions.map((option) => (
            <Button
              key={option.value}
              size="xs"
              variant={variant === option.value ? "secondary" : "ghost"}
              aria-label={`Variant: ${option.label}`}
              aria-pressed={variant === option.value}
              onClick={() => {
                setVariant(option.value)
              }}
            >
              {option.label}
            </Button>
          ))}
        </fieldset>
        <fieldset className="flex flex-wrap items-center gap-1 border-0 p-0">
          <legend className="sr-only">Side</legend>
          {sideOptions.map((option) => (
            <Button
              key={option.value}
              size="xs"
              variant={side === option.value ? "secondary" : "ghost"}
              aria-label={`Side: ${option.label}`}
              aria-pressed={side === option.value}
              onClick={() => {
                setSide(option.value)
              }}
            >
              {option.label}
            </Button>
          ))}
        </fieldset>
        <fieldset className="flex flex-wrap items-center gap-1 border-0 p-0">
          <legend className="sr-only">Collapse mode</legend>
          {collapsibleOptions.map((option) => (
            <Button
              key={option.value}
              size="xs"
              variant={collapsible === option.value ? "secondary" : "ghost"}
              aria-label={`Collapse mode: ${option.label}`}
              aria-pressed={collapsible === option.value}
              onClick={() => {
                setCollapsible(option.value)
              }}
            >
              {option.label}
            </Button>
          ))}
        </fieldset>
      </Demo>
      <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
        <div className="relative isolate h-[360px] overflow-hidden md:h-[460px] md:[transform:translateZ(0)]">
          <SidebarProvider
            open={open}
            onOpenChange={setOpen}
            className={cn("h-full min-h-0", side === "right" && "flex-row-reverse")}
          >
            <Sidebar variant={variant} side={side} collapsible={collapsible} className="h-full">
              <SidebarHeader>
                <div className="flex h-10 items-center px-2">
                  <span className="truncate text-sm font-semibold tracking-tight group-data-[collapsible=icon]:hidden">
                    Acme
                  </span>
                </div>
                <SidebarInput
                  aria-label="Search workspace"
                  placeholder="Search workspace"
                  className="group-data-[collapsible=icon]:hidden"
                />
              </SidebarHeader>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                  <SidebarGroupAction aria-label="New note">
                    <PlusIcon />
                  </SidebarGroupAction>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      <SidebarMenuItem>
                        <SidebarMenuButton
                          isActive={active === "home"}
                          tooltip="Home"
                          onClick={() => {
                            setActive("home")
                          }}
                        >
                          <HouseIcon />
                          <span>Home</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                      <SidebarMenuItem>
                        <SidebarMenuButton
                          isActive={active === "notes"}
                          tooltip="Notes"
                          onClick={() => {
                            setActive("notes")
                          }}
                        >
                          <StickyNoteIcon />
                          <span>Notes</span>
                        </SidebarMenuButton>
                        <SidebarMenuBadge>3</SidebarMenuBadge>
                      </SidebarMenuItem>
                      <SidebarMenuItem>
                        <SidebarMenuButton
                          isActive={active === "settings"}
                          tooltip="Settings"
                          onClick={() => {
                            setActive("settings")
                          }}
                        >
                          <SettingsIcon />
                          <span>Settings</span>
                        </SidebarMenuButton>
                        <SidebarMenuAction showOnHover aria-label="More settings options">
                          <MoreHorizontalIcon />
                        </SidebarMenuAction>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
                <SidebarSeparator />
                <SidebarGroup>
                  <SidebarGroupLabel>Saved views</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      <SidebarMenuItem>
                        <SidebarMenuButton tooltip="Recent notes">
                          <ClockIcon />
                          <span>Recent</span>
                        </SidebarMenuButton>
                        <SidebarMenuSub>
                          <SidebarMenuSubItem>
                            <SidebarMenuSubButton href="#sidebar" isActive>
                              Morning pages
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                          <SidebarMenuSubItem>
                            <SidebarMenuSubButton href="#sidebar">
                              Weekly review
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        </SidebarMenuSub>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              </SidebarContent>
              <SidebarFooter>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Account">
                      <UserIcon />
                      <span>Ada Lovelace</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarFooter>
              <SidebarRail />
            </Sidebar>
            <SidebarInset className="min-h-0">
              <header className="flex h-12 shrink-0 items-center gap-2 border-b px-3">
                <SidebarTrigger className="-ms-1" />
                <Separator orientation="vertical" className="h-4" />
                <span className="text-sm font-medium">Overview</span>
              </header>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="max-w-sm">
                  <h3 className="text-sm font-medium">Navigation frame</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Collapse the sidebar with the trigger or Ctrl+B. Hover a collapsed item to see
                    its tooltip.
                  </p>
                </div>
              </div>
            </SidebarInset>
          </SidebarProvider>
        </div>
      </div>
      <Demo label="Loading menu">
        <LoadingMenuDemo />
      </Demo>
    </ShowcaseSection>
  )
}

export { SidebarSection }
