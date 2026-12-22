import type { SubmitEvent } from "react"

import { Button } from "@acme/ui/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@acme/ui/components/card"
import { Collapsible, CollapsiblePanel } from "@acme/ui/components/collapsible"
import { Input } from "@acme/ui/components/input"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@acme/ui/components/sheet"
import { Textarea } from "@acme/ui/components/textarea"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const sheetSides = ["left", "right", "top", "bottom"] as const
type SheetSide = (typeof sheetSides)[number]

const initialNote = {
  title: "Weekly planning",
  body: "Draft the agenda, gather open decisions and share notes before the meeting.",
}

const SheetSection = () => {
  const [savedNote, setSavedNote] = useState(initialNote)
  const [draftTitle, setDraftTitle] = useState(initialNote.title)
  const [draftBody, setDraftBody] = useState(initialNote.body)
  const [titleError, setTitleError] = useState<string | null>(null)
  const [bodyError, setBodyError] = useState<string | null>(null)
  const [openSide, setOpenSide] = useState<SheetSide | null>(null)

  const handleOpenChange = (side: SheetSide, open: boolean) => {
    if (open) {
      setDraftTitle(savedNote.title)
      setDraftBody(savedNote.body)
      setTitleError(null)
      setBodyError(null)
      setOpenSide(side)
      return
    }

    setOpenSide((current) => (current === side ? null : current))
  }

  const handleSave = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const title = draftTitle.trim()
    const body = draftBody.trim()
    const nextTitleError = title.length > 0 ? null : "Enter a title for the note."
    const nextBodyError = body.length > 0 ? null : "Enter some note text."
    setTitleError(nextTitleError)
    setBodyError(nextBodyError)

    if (nextTitleError !== null || nextBodyError !== null) {
      return
    }

    setSavedNote({ title, body })
    setOpenSide(null)
  }

  return (
    <ShowcaseSection
      id="sheet"
      title="Sheet"
      module="components/sheet.tsx"
      description="A panel that slides in from any edge, closes with Escape or a press outside, and returns focus when it goes."
    >
      <Demo label="Open from an edge">
        {sheetSides.map((side) => {
          const formId = `showcase-sheet-form-${side}`
          const titleId = `showcase-sheet-title-${side}`
          const bodyId = `showcase-sheet-body-${side}`
          const titleErrorId = `${titleId}-error`
          const bodyErrorId = `${bodyId}-error`

          return (
            <Sheet
              key={side}
              side={side}
              modal="trap-focus"
              open={openSide === side}
              onOpenChange={(open) => {
                handleOpenChange(side, open)
              }}
            >
              <SheetTrigger render={<Button variant="outline" />}>Open {side} sheet</SheetTrigger>
              <SheetContent
                showCloseButton={side !== "bottom"}
                backdropClassName="pointer-events-none"
              >
                <SheetHeader>
                  <SheetTitle>Sheet from {side}</SheetTitle>
                  <SheetDescription>
                    Edit the note and save it to update the preview on this page.
                  </SheetDescription>
                </SheetHeader>
                <form
                  id={formId}
                  onSubmit={handleSave}
                  className="flex flex-1 flex-col gap-4"
                  noValidate
                >
                  <div className="flex flex-col gap-4 px-4">
                    <div className="flex flex-col">
                      <label htmlFor={titleId} className="mb-1.5 text-sm font-medium">
                        Title
                      </label>
                      <Input
                        id={titleId}
                        value={draftTitle}
                        onChange={(event) => {
                          setDraftTitle(event.target.value)
                          if (titleError !== null) {
                            setTitleError(null)
                          }
                        }}
                        aria-invalid={titleError === null ? undefined : true}
                        aria-describedby={titleError === null ? undefined : titleErrorId}
                      />
                      <Collapsible open={titleError !== null}>
                        <CollapsiblePanel>
                          <p
                            id={titleErrorId}
                            className="pt-1.5 text-xs leading-normal text-destructive"
                          >
                            {titleError}
                          </p>
                        </CollapsiblePanel>
                      </Collapsible>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor={bodyId} className="mb-1.5 text-sm font-medium">
                        Note
                      </label>
                      <Textarea
                        id={bodyId}
                        rows={4}
                        value={draftBody}
                        onChange={(event) => {
                          setDraftBody(event.target.value)
                          if (bodyError !== null) {
                            setBodyError(null)
                          }
                        }}
                        aria-invalid={bodyError === null ? undefined : true}
                        aria-describedby={bodyError === null ? undefined : bodyErrorId}
                      />
                      <Collapsible open={bodyError !== null}>
                        <CollapsiblePanel>
                          <p
                            id={bodyErrorId}
                            className="pt-1.5 text-xs leading-normal text-destructive"
                          >
                            {bodyError}
                          </p>
                        </CollapsiblePanel>
                      </Collapsible>
                    </div>
                  </div>
                  <SheetFooter>
                    <Button type="submit">Save</Button>
                    <SheetClose render={<Button variant="outline" />}>Done</SheetClose>
                  </SheetFooter>
                </form>
              </SheetContent>
            </Sheet>
          )
        })}
      </Demo>
      <Demo label="Note preview">
        <Card className="w-full max-w-xl" aria-live="polite">
          <CardHeader>
            <CardTitle>
              <h3>{savedNote.title}</h3>
            </CardTitle>
            <CardDescription>Saved from the sheet form.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-normal whitespace-pre-wrap">{savedNote.body}</p>
          </CardContent>
        </Card>
      </Demo>
    </ShowcaseSection>
  )
}

export { SheetSection }
