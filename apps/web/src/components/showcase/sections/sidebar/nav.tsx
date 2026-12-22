import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from "@acme/ui/components/sidebar"
import {
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
  HouseIcon,
  MoreHorizontalIcon,
  PlusIcon,
  SettingsIcon,
  StickyNoteIcon,
} from "lucide-react"

import type { ActivePage, SavedView } from "@/components/showcase/sections/sidebar/types"

import { AccountMenu } from "@/components/showcase/sections/sidebar/account-menu"

type SidebarNavProps = {
  activePage: ActivePage
  activeViewId: string
  compactNavigation: boolean
  notesCount: number
  onAddView: () => void
  onProfile: () => void
  onPreferences: () => void
  onRecentExpandedChange: (open: boolean) => void
  onSearchChange: (value: string) => void
  onSelectPage: (page: ActivePage) => void
  onSelectView: (view: SavedView) => void
  onSettingsExpandedChange: (open: boolean) => void
  onSignOut: () => void
  recentExpanded: boolean
  search: string
  settingsExpanded: boolean
  showNotesBadge: boolean
  views: SavedView[]
}

const SidebarNav = ({
  activePage,
  activeViewId,
  compactNavigation,
  notesCount,
  onAddView,
  onProfile,
  onPreferences,
  onRecentExpandedChange,
  onSearchChange,
  onSelectPage,
  onSelectView,
  onSettingsExpandedChange,
  onSignOut,
  recentExpanded,
  search,
  settingsExpanded,
  showNotesBadge,
  views,
}: SidebarNavProps) => {
  const query = search.trim().toLowerCase()
  const filteredViews = views.filter((view) => view.title.toLowerCase().includes(query))
  const rowSize = compactNavigation ? "sm" : "default"

  return (
    <>
      <SidebarHeader>
        <div className="flex h-10 items-center px-2">
          <span className="truncate text-sm font-semibold tracking-tight group-data-[collapsible=icon]:hidden">
            Acme
          </span>
        </div>
        <SidebarInput
          aria-label="Search saved views"
          placeholder="Search saved views"
          value={search}
          onChange={(event) => {
            onSearchChange(event.target.value)
          }}
          className="group-data-[collapsible=icon]:hidden"
        />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupAction aria-label="Add saved view" onClick={onAddView}>
            <PlusIcon />
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activePage === "home"}
                  tooltip="Home"
                  size={rowSize}
                  onClick={() => {
                    onSelectPage("home")
                  }}
                >
                  <HouseIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={activePage === "notes"}
                  tooltip="Notes"
                  size={rowSize}
                  onClick={() => {
                    onSelectPage("notes")
                  }}
                >
                  <StickyNoteIcon />
                  <span>Notes</span>
                </SidebarMenuButton>
                {showNotesBadge ? <SidebarMenuBadge>{notesCount}</SidebarMenuBadge> : null}
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={
                    activePage === "settings" ||
                    activePage === "profile" ||
                    activePage === "billing"
                  }
                  tooltip="Settings"
                  size={rowSize}
                  onClick={() => {
                    onSelectPage("settings")
                  }}
                >
                  <SettingsIcon />
                  <span>Settings</span>
                </SidebarMenuButton>
                <SidebarMenuAction
                  showOnHover
                  aria-label="More settings options"
                  aria-expanded={settingsExpanded}
                  onClick={() => {
                    onSettingsExpandedChange(!settingsExpanded)
                  }}
                >
                  <MoreHorizontalIcon />
                </SidebarMenuAction>
                {settingsExpanded ? (
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton
                        render={<button type="button" aria-label="Profile" />}
                        isActive={activePage === "profile"}
                        onClick={() => {
                          onSelectPage("profile")
                        }}
                      >
                        <span>Profile</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton
                        render={<button type="button" aria-label="Billing" />}
                        isActive={activePage === "billing"}
                        onClick={() => {
                          onSelectPage("billing")
                        }}
                      >
                        <span>Billing</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                ) : null}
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
                <SidebarMenuButton
                  tooltip="Recent notes"
                  aria-expanded={recentExpanded}
                  size={rowSize}
                  onClick={() => {
                    onRecentExpandedChange(!recentExpanded)
                  }}
                >
                  <ClockIcon />
                  <span>Recent</span>
                  {recentExpanded ? (
                    <ChevronDownIcon className="ms-auto" aria-hidden="true" />
                  ) : (
                    <ChevronRightIcon className="ms-auto" aria-hidden="true" />
                  )}
                </SidebarMenuButton>
                {recentExpanded ? (
                  <SidebarMenuSub>
                    {filteredViews.length === 0 ? (
                      <SidebarMenuSubItem>
                        <span className="block px-2 py-1 text-xs leading-normal text-muted-foreground">
                          No saved views match.
                        </span>
                      </SidebarMenuSubItem>
                    ) : (
                      filteredViews.map((view) => (
                        <SidebarMenuSubItem key={view.id}>
                          <SidebarMenuSubButton
                            render={<button type="button" aria-label={view.title} />}
                            isActive={activePage === "view" && activeViewId === view.id}
                            onClick={() => {
                              onSelectView(view)
                            }}
                          >
                            <span>{view.title}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))
                    )}
                  </SidebarMenuSub>
                ) : null}
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <AccountMenu
              onProfile={onProfile}
              onPreferences={onPreferences}
              onSignOut={onSignOut}
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  )
}

export { SidebarNav }
