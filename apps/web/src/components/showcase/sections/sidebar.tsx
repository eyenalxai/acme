import type { ReactNode } from "react"

import { AutoHeight } from "@acme/ui/components/auto-height"
import { Badge } from "@acme/ui/components/badge"
import { Collapsible, CollapsiblePanel } from "@acme/ui/components/collapsible"
import { Sidebar, SidebarInset, SidebarProvider, SidebarTrigger } from "@acme/ui/components/sidebar"
import { Swap } from "@acme/ui/components/swap"
import { cn } from "@acme/ui/lib/utils"
import { useRef, useState } from "react"

import type {
  ActivePage,
  Plan,
  SavedView,
  SidebarCollapsible,
  SidebarSide,
  SidebarVariant,
} from "@/components/showcase/sections/sidebar/types"

import { Demo, ShowcaseSection } from "@/components/showcase/section"
import {
  collapsibleOptions,
  sideOptions,
  variantOptions,
} from "@/components/showcase/sections/sidebar/config"
import { LoadingMenuDemo } from "@/components/showcase/sections/sidebar/loading-menu"
import { SidebarNav } from "@/components/showcase/sections/sidebar/nav"
import { OptionGroup } from "@/components/showcase/sections/sidebar/options"
import {
  BillingPanel,
  HomePanel,
  NotesPanel,
  ProfilePanel,
  SettingsPanel,
  SignedOutPanel,
  ViewPanel,
} from "@/components/showcase/sections/sidebar/panels"

const initialViews: SavedView[] = [
  { id: "morning", title: "Morning pages" },
  { id: "weekly", title: "Weekly review" },
]

const initialNotes = ["Morning pages", "Weekly review", "Launch checklist"]

const pageTitles: Record<Exclude<ActivePage, "notes" | "view">, string> = {
  home: "Overview",
  settings: "Settings",
  profile: "Profile",
  billing: "Billing",
  "signed-out": "Signed out",
}

const pageTitleFor = (
  activePage: ActivePage,
  activeView: SavedView | null,
  selectedNote: string | null,
): string => {
  if (activePage === "notes") {
    return selectedNote ?? "Notes"
  }
  if (activePage === "view") {
    return activeView?.title ?? "Saved view"
  }
  return pageTitles[activePage]
}

const SidebarSection = () => {
  const [open, setOpen] = useState(true)
  const [variant, setVariant] = useState<SidebarVariant>("inset")
  const [side, setSide] = useState<SidebarSide>("left")
  const [collapsible, setCollapsible] = useState<SidebarCollapsible>("icon")
  const [activePage, setActivePage] = useState<ActivePage>("home")
  const [activeViewId, setActiveViewId] = useState("morning")
  const [search, setSearch] = useState("")
  const [views, setViews] = useState(initialViews)
  const [recentExpanded, setRecentExpanded] = useState(true)
  const [settingsExpanded, setSettingsExpanded] = useState(false)
  const [notes, setNotes] = useState(initialNotes)
  const [selectedNote, setSelectedNote] = useState<string | null>(null)
  const [showNotesBadge, setShowNotesBadge] = useState(true)
  const [compactNavigation, setCompactNavigation] = useState(false)
  const [plan, setPlan] = useState<Plan>("Free")
  const nextViewId = useRef(3)
  const nextNoteId = useRef(4)

  const activeView = views.find((view) => view.id === activeViewId) ?? null

  const selectPage = (page: ActivePage) => {
    setActivePage(page)
    if (page === "notes") {
      setSelectedNote(null)
    }
  }

  const selectView = (view: SavedView) => {
    setActivePage("view")
    setActiveViewId(view.id)
  }

  const addView = () => {
    const id = `view-${nextViewId.current}`
    const view: SavedView = { id, title: `Untitled view ${nextViewId.current}` }
    nextViewId.current += 1
    setViews((current) => [...current, view])
    setSearch("")
    setRecentExpanded(true)
    selectView(view)
  }

  const addNote = () => {
    const title = `Untitled note ${nextNoteId.current}`
    nextNoteId.current += 1
    setNotes((current) => [...current, title])
    setSelectedNote(null)
    setActivePage("notes")
  }

  const removeView = (id: string) => {
    setViews((current) => current.filter((view) => view.id !== id))
    if (activeViewId === id) {
      setActivePage("home")
    }
  }

  const panels: Record<ActivePage, ReactNode> = {
    home: (
      <HomePanel
        onAddNote={addNote}
        onOpenNotes={() => {
          selectPage("notes")
        }}
      />
    ),
    notes: (
      <NotesPanel
        notes={notes}
        selectedNote={selectedNote}
        onAddNote={addNote}
        onBackToNotes={() => {
          setSelectedNote(null)
        }}
        onSelectNote={setSelectedNote}
      />
    ),
    settings: (
      <SettingsPanel
        showNotesBadge={showNotesBadge}
        compactNavigation={compactNavigation}
        onShowNotesBadgeChange={setShowNotesBadge}
        onCompactNavigationChange={setCompactNavigation}
      />
    ),
    view:
      activeView === null ? null : (
        <ViewPanel
          view={activeView}
          onOpenNotes={() => {
            selectPage("notes")
          }}
          onRemoveView={removeView}
        />
      ),
    profile: (
      <ProfilePanel
        onBack={() => {
          setActivePage("home")
        }}
      />
    ),
    billing: <BillingPanel plan={plan} onSetPlan={setPlan} />,
    "signed-out": (
      <SignedOutPanel
        onSignIn={() => {
          setActivePage("home")
        }}
      />
    ),
  }

  const pageTitle = pageTitleFor(activePage, activeView, selectedNote)

  return (
    <ShowcaseSection
      id="sidebar"
      title="Sidebar"
      module="components/sidebar.tsx"
      description="A collapsible navigation frame with an icon rail, tooltips, nested links and a working workspace demo with labeled configuration controls."
    >
      <Demo label="Configuration" className="items-start">
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <OptionGroup
            label="Variant"
            options={variantOptions}
            value={variant}
            onChange={setVariant}
          />
          <OptionGroup label="Side" options={sideOptions} value={side} onChange={setSide} />
          <OptionGroup
            label="Collapse"
            options={collapsibleOptions}
            value={collapsible}
            onChange={(next) => {
              setCollapsible(next)
              if (next === "none") {
                setOpen(true)
              }
            }}
          />
        </div>
      </Demo>
      <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
        <div className="relative isolate h-[420px] overflow-hidden md:h-[520px] md:[transform:translateZ(0)]">
          <SidebarProvider
            open={open}
            onOpenChange={setOpen}
            className={cn("h-full min-h-0", side === "right" && "flex-row-reverse")}
          >
            <Sidebar variant={variant} side={side} collapsible={collapsible} className="h-full">
              <SidebarNav
                activePage={activePage}
                activeViewId={activeViewId}
                compactNavigation={compactNavigation}
                notesCount={notes.length}
                onAddView={addView}
                onProfile={() => {
                  setActivePage("profile")
                }}
                onPreferences={() => {
                  setActivePage("settings")
                }}
                onRecentExpandedChange={setRecentExpanded}
                onSearchChange={setSearch}
                onSelectPage={selectPage}
                onSelectView={selectView}
                onSettingsExpandedChange={setSettingsExpanded}
                onSignOut={() => {
                  setActivePage("signed-out")
                }}
                recentExpanded={recentExpanded}
                search={search}
                settingsExpanded={settingsExpanded}
                showNotesBadge={showNotesBadge}
                views={views}
              />
            </Sidebar>
            <SidebarInset className="min-h-0">
              <header className="flex h-12 shrink-0 items-center gap-2 border-b px-3">
                <Collapsible open={collapsible !== "none"} orientation="horizontal">
                  <CollapsiblePanel className={cn("shrink-0", collapsible !== "none" && "-ms-1")}>
                    <SidebarTrigger />
                  </CollapsiblePanel>
                </Collapsible>
                <Swap swapKey={pageTitle} className="min-w-0" contentClassName="max-w-full">
                  <span className="truncate text-sm font-medium">{pageTitle}</span>
                </Swap>
                <Collapsible open={plan === "Pro"} orientation="horizontal">
                  <CollapsiblePanel className={cn("shrink-0", plan === "Pro" && "ms-auto me-2")}>
                    <Badge variant="info" size="sm">
                      Pro
                    </Badge>
                  </CollapsiblePanel>
                </Collapsible>
              </header>
              <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-6">
                <AutoHeight className="shrink-0">
                  <Swap swapKey={activePage} block>
                    {panels[activePage]}
                  </Swap>
                </AutoHeight>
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
