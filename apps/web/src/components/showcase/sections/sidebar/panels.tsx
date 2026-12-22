import { AnimatedList } from "@acme/ui/components/animated-list"
import { AnimatedNumber } from "@acme/ui/components/animated-number"
import { AutoSize } from "@acme/ui/components/auto-size"
import { Avatar, AvatarFallback } from "@acme/ui/components/avatar"
import { Badge } from "@acme/ui/components/badge"
import { Button } from "@acme/ui/components/button"
import { Swap } from "@acme/ui/components/swap"
import { Switch } from "@acme/ui/components/switch"
import { PlusIcon } from "lucide-react"

import type { Plan, SavedView } from "@/components/showcase/sections/sidebar/types"

const HomePanel = ({
  onAddNote,
  onOpenNotes,
}: {
  onAddNote: () => void
  onOpenNotes: () => void
}) => (
  <div className="flex max-w-sm flex-col gap-2">
    <h3 className="text-sm leading-snug font-medium">Navigation frame</h3>
    <p className="text-sm leading-normal text-muted-foreground">
      Collapse the sidebar with the trigger or Ctrl+B. Every item, view and setting in this demo
      changes the state you see here.
    </p>
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" onClick={onAddNote}>
        <PlusIcon data-icon="inline-start" aria-hidden="true" />
        Add note
      </Button>
      <Button variant="outline" size="sm" onClick={onOpenNotes}>
        Open notes
      </Button>
    </div>
  </div>
)

const NotesPanel = ({
  notes,
  selectedNote,
  onAddNote,
  onBackToNotes,
  onSelectNote,
}: {
  notes: string[]
  selectedNote: string | null
  onAddNote: () => void
  onBackToNotes: () => void
  onSelectNote: (note: string) => void
}) => (
  <div className="w-full max-w-sm">
    <Swap swapKey={selectedNote === null ? "list" : `note:${selectedNote}`} block>
      {selectedNote === null ? (
        <div className="flex flex-col gap-3">
          <h3 className="text-sm leading-snug font-medium">
            Notes · <AnimatedNumber value={notes.length} />
          </h3>
          <AnimatedList items={notes} getKey={(note) => note} className="flex flex-col gap-2">
            {(note) => (
              <button
                type="button"
                className="w-full rounded-lg border bg-card px-3 py-2 text-left text-sm leading-normal transition-colors duration-150 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                onClick={() => {
                  onSelectNote(note)
                }}
              >
                {note}
              </button>
            )}
          </AnimatedList>
          <div>
            <Button variant="outline" size="sm" onClick={onAddNote}>
              <PlusIcon data-icon="inline-start" aria-hidden="true" />
              Add note
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <h3 className="text-sm leading-snug font-medium">{selectedNote}</h3>
          <p className="text-sm leading-normal text-muted-foreground">
            This note lives in local state. Add another note or switch views to see the badge and
            list update.
          </p>
          <div>
            <Button variant="outline" size="sm" onClick={onBackToNotes}>
              Back to notes
            </Button>
          </div>
        </div>
      )}
    </Swap>
  </div>
)

const SettingsPanel = ({
  showNotesBadge,
  compactNavigation,
  onShowNotesBadgeChange,
  onCompactNavigationChange,
}: {
  showNotesBadge: boolean
  compactNavigation: boolean
  onShowNotesBadgeChange: (value: boolean) => void
  onCompactNavigationChange: (value: boolean) => void
}) => (
  <div className="flex max-w-sm flex-col gap-4">
    <h3 className="text-sm leading-snug font-medium">Navigation settings</h3>
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="flex flex-col gap-0.5">
        <label htmlFor="showcase-sidebar-badge" className="font-medium">
          Show notes badge
        </label>
        <span className="text-sm leading-normal text-muted-foreground">
          Show the note count next to Notes.
        </span>
      </span>
      <Switch
        id="showcase-sidebar-badge"
        checked={showNotesBadge}
        onCheckedChange={onShowNotesBadgeChange}
      />
    </div>
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="flex flex-col gap-0.5">
        <label htmlFor="showcase-sidebar-compact" className="font-medium">
          Compact navigation
        </label>
        <span className="text-sm leading-normal text-muted-foreground">
          Use smaller menu rows in the sidebar.
        </span>
      </span>
      <Switch
        id="showcase-sidebar-compact"
        checked={compactNavigation}
        onCheckedChange={onCompactNavigationChange}
      />
    </div>
  </div>
)

const ViewPanel = ({
  view,
  onOpenNotes,
  onRemoveView,
}: {
  view: SavedView
  onOpenNotes: () => void
  onRemoveView: (id: string) => void
}) => (
  <div className="flex max-w-sm flex-col gap-3">
    <h3 className="text-sm leading-snug font-medium">{view.title}</h3>
    <p className="text-sm leading-normal text-muted-foreground">
      A saved filter for notes that match “{view.title}”. Search in the sidebar filters this list.
    </p>
    <div className="flex flex-wrap gap-2">
      <Button size="sm" onClick={onOpenNotes}>
        Open notes
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          onRemoveView(view.id)
        }}
      >
        Remove view
      </Button>
    </div>
  </div>
)

const ProfilePanel = ({ onBack }: { onBack: () => void }) => (
  <div className="flex max-w-sm flex-col gap-3">
    <div className="flex items-center gap-3">
      <Avatar size="lg">
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <div className="grid min-w-0 text-sm leading-tight">
        <span className="truncate font-medium">Ada Lovelace</span>
        <span className="truncate text-xs text-muted-foreground">ada@example.com</span>
      </div>
    </div>
    <p className="text-sm leading-normal text-muted-foreground">
      Workspace owner since 2024. Profile changes are not wired in this demo.
    </p>
    <div>
      <Button variant="outline" size="sm" onClick={onBack}>
        Back to overview
      </Button>
    </div>
  </div>
)

const BillingPanel = ({ plan, onSetPlan }: { plan: Plan; onSetPlan: (plan: Plan) => void }) => (
  <div className="flex max-w-sm flex-col gap-3">
    <div className="flex items-center gap-2">
      <h3 className="text-sm leading-snug font-medium">Workspace plan</h3>
      <AutoSize
        animateWidth
        animateHeight={false}
        className="inline-flex items-center"
        innerClassName="inline-flex items-center"
      >
        <Swap swapKey={plan}>
          <Badge variant={plan === "Pro" ? "info" : "secondary"} size="sm">
            {plan}
          </Badge>
        </Swap>
      </AutoSize>
    </div>
    <Swap swapKey={plan} block>
      <p className="text-sm leading-normal text-muted-foreground">
        {plan === "Pro"
          ? "Unlimited saved views, 50 GB storage and priority support."
          : "3 saved views, 5 GB storage and community support."}
      </p>
    </Swap>
    <div>
      <Button
        size="sm"
        variant={plan === "Pro" ? "outline" : "default"}
        onClick={() => {
          onSetPlan(plan === "Pro" ? "Free" : "Pro")
        }}
      >
        <AutoSize
          animateWidth
          animateHeight={false}
          className="inline-flex shrink-0 items-center"
          innerClassName="inline-flex items-center"
        >
          <Swap swapKey={plan}>{plan === "Pro" ? "Switch to Free" : "Upgrade to Pro"}</Swap>
        </AutoSize>
      </Button>
    </div>
  </div>
)

const SignedOutPanel = ({ onSignIn }: { onSignIn: () => void }) => (
  <div className="flex max-w-sm flex-col gap-3">
    <h3 className="text-sm leading-snug font-medium">You are signed out</h3>
    <p className="text-sm leading-normal text-muted-foreground">
      The sidebar stays visible so you can sign back in.
    </p>
    <div>
      <Button size="sm" onClick={onSignIn}>
        Sign back in
      </Button>
    </div>
  </div>
)

export {
  BillingPanel,
  HomePanel,
  NotesPanel,
  ProfilePanel,
  SettingsPanel,
  SignedOutPanel,
  ViewPanel,
}
