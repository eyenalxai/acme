import { AnimatedNumber } from "@acme/ui/components/animated-number"
import { Button } from "@acme/ui/components/button"
import { Checkbox } from "@acme/ui/components/checkbox"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@acme/ui/components/item"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@acme/ui/components/sheet"
import { Swap } from "@acme/ui/components/swap"
import { Switch } from "@acme/ui/components/switch"
import { BellIcon, BellOffIcon, FileTextIcon } from "lucide-react"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const noteImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23e4e4e7'/%3E%3Crect x='8' y='9' width='24' height='3' rx='1.5' fill='%2371717a'/%3E%3Crect x='8' y='17' width='18' height='3' rx='1.5' fill='%23a1a1aa'/%3E%3Crect x='8' y='25' width='21' height='3' rx='1.5' fill='%23a1a1aa'/%3E%3C/svg%3E"

type Note = {
  title: string
  meta: string
  body: string
}

type ChecklistStep = {
  id: string
  label: string
  done: boolean
}

const roadmapNote: Note = {
  title: "Quarterly roadmap",
  meta: "Edited by Ada 2 hours ago",
  body: "Move billing to the new pricing tiers, trim onboarding to three steps and publish the migration guide before the next release.",
}

const morningPagesNote: Note = {
  title: "Morning pages",
  meta: "Three tasks for today",
  body: "Finish the release notes, rotate the signing key and send the support handoff before the afternoon review.",
}

const initialChecklist: ChecklistStep[] = [
  { id: "release-notes", label: "Confirm the release notes", done: true },
  { id: "signing-key", label: "Rotate the signing key", done: true },
  { id: "support-team", label: "Notify the support team", done: false },
]

const ItemSection = () => {
  const [noteOpen, setNoteOpen] = useState(false)
  const [selectedNote, setSelectedNote] = useState<Note>(roadmapNote)
  const [reminderOn, setReminderOn] = useState(false)
  const [checklistOpen, setChecklistOpen] = useState(false)
  const [checklist, setChecklist] = useState<ChecklistStep[]>(initialChecklist)

  const completedSteps = checklist.filter((step) => step.done).length

  const openNote = (note: Note) => {
    setSelectedNote(note)
    setNoteOpen(true)
  }

  const toggleChecklistStep = (stepId: string, done: boolean) => {
    setChecklist((steps) => steps.map((step) => (step.id === stepId ? { ...step, done } : step)))
  }

  return (
    <ShowcaseSection
      id="item"
      title="Item"
      module="components/item.tsx"
      description="Rows for lists and search results, with media, metadata and actions that stay aligned."
    >
      <Demo label="Default, outline and muted">
        <ItemGroup className="max-w-xl">
          <Item
            render={
              <button type="button" aria-label="Open quarterly roadmap" aria-haspopup="dialog" />
            }
            className="cursor-pointer text-left hover:bg-muted"
            onClick={() => {
              openNote(roadmapNote)
            }}
          >
            <ItemMedia variant="icon">
              <FileTextIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Quarterly roadmap</ItemTitle>
              <ItemDescription>Edited by Ada 2 hours ago</ItemDescription>
            </ItemContent>
          </Item>
          <ItemSeparator />
          <Item variant="outline" size="sm">
            <ItemMedia variant="image">
              <img src={noteImage} alt="" width={40} height={40} />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Morning pages</ItemTitle>
              <ItemDescription>Three tasks for today</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button
                type="button"
                variant="outline"
                size="xs"
                aria-haspopup="dialog"
                onClick={() => {
                  openNote(morningPagesNote)
                }}
              >
                Open note
              </Button>
            </ItemActions>
          </Item>
          <Item variant="muted" size="xs">
            <ItemMedia variant="icon">
              <Swap swapKey={reminderOn}>{reminderOn ? <BellIcon /> : <BellOffIcon />}</Swap>
            </ItemMedia>
            <ItemContent>
              <ItemTitle id="weekly-review-title">Weekly review reminder</ItemTitle>
              <ItemDescription>Fridays at 16:00</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Switch
                aria-labelledby="weekly-review-title"
                checked={reminderOn}
                onCheckedChange={(checked) => {
                  setReminderOn(checked)
                }}
              />
            </ItemActions>
          </Item>
        </ItemGroup>
      </Demo>
      <Demo label="Header and footer" className="items-start">
        <Item variant="outline" className="max-w-xl flex-col items-stretch gap-3">
          <ItemHeader>
            <span className="text-sm font-medium">Pinned note</span>
            <span className="text-xs leading-normal text-muted-foreground">2 min read</span>
          </ItemHeader>
          <ItemContent>
            <ItemTitle>Launch checklist</ItemTitle>
            <ItemDescription>
              Confirm the release notes, rotate the signing key and notify the support team.
            </ItemDescription>
          </ItemContent>
          <ItemFooter>
            <span className="text-xs leading-normal text-muted-foreground">
              Shared with 3 people
            </span>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              aria-haspopup="dialog"
              onClick={() => {
                setChecklistOpen(true)
              }}
            >
              View checklist
            </Button>
          </ItemFooter>
        </Item>
      </Demo>
      <Sheet open={noteOpen} onOpenChange={setNoteOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{selectedNote.title}</SheetTitle>
            <SheetDescription>{selectedNote.meta}</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-2 px-4">
            <p className="text-sm leading-normal">{selectedNote.body}</p>
          </div>
          <SheetFooter>
            <SheetClose render={<Button variant="outline" />}>Close note</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <Sheet open={checklistOpen} onOpenChange={setChecklistOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Launch checklist</SheetTitle>
            <SheetDescription>Confirm each step before the release goes out.</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-3 px-4">
            <output className="block text-xs leading-normal text-muted-foreground">
              <AnimatedNumber
                value={completedSteps}
                format={(value) => `${Math.round(value)} of ${checklist.length} done`}
              />
            </output>
            <div className="flex flex-col gap-2.5">
              {checklist.map((step) => (
                <label
                  key={step.id}
                  className="flex cursor-pointer items-start gap-2 text-sm leading-normal"
                >
                  <Checkbox
                    checked={step.done}
                    onCheckedChange={(checked) => {
                      toggleChecklistStep(step.id, checked === true)
                    }}
                  />
                  <span
                    className={
                      step.done
                        ? "text-muted-foreground line-through transition-colors duration-200"
                        : "transition-colors duration-200"
                    }
                  >
                    {step.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
          <SheetFooter>
            <SheetClose render={<Button variant="outline" />}>Done</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </ShowcaseSection>
  )
}

export { ItemSection }
