import { AnimatedList } from "@acme/ui/components/animated-list"
import { AnimatedNumber } from "@acme/ui/components/animated-number"
import { AutoHeight } from "@acme/ui/components/auto-height"
import { Button } from "@acme/ui/components/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@acme/ui/components/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@acme/ui/components/empty"
import { Input } from "@acme/ui/components/input"
import { Item, ItemContent, ItemDescription, ItemTitle } from "@acme/ui/components/item"
import { Textarea } from "@acme/ui/components/textarea"
import { ArchiveIcon, InboxIcon, PlusIcon, Trash2Icon } from "lucide-react"
import { useState, useRef } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

type Draft = {
  id: number
  title: string
  body: string
}

const DraftDemo = () => {
  const [drafts, setDrafts] = useState<Draft[]>([])
  const [activeId, setActiveId] = useState<number | null>(null)
  const nextId = useRef(1)
  const activeDraft = drafts.find((draft) => draft.id === activeId) ?? null

  const startDraft = () => {
    const id = nextId.current
    const draft: Draft = { id, title: `Untitled draft ${id}`, body: "" }
    nextId.current += 1
    setDrafts((current) => [...current, draft])
    setActiveId(draft.id)
  }

  const updateDraft = (id: number, update: (draft: Draft) => Draft) => {
    setDrafts((current) => current.map((draft) => (draft.id === id ? update(draft) : draft)))
  }

  const deleteDraft = (id: number) => {
    setDrafts((current) => current.filter((draft) => draft.id !== id))
    if (activeId === id) {
      setActiveId(null)
    }
  }

  return (
    <AutoHeight className="w-full max-w-xl">
      {drafts.length === 0 ? (
        <Empty className="w-full border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon />
            </EmptyMedia>
            <EmptyTitle>No drafts yet</EmptyTitle>
            <EmptyDescription>Notes you start but do not publish show up here.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" size="sm" onClick={startDraft}>
              <PlusIcon data-icon="inline-start" aria-hidden="true" />
              Start a draft
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="flex w-full flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={startDraft}>
              <PlusIcon data-icon="inline-start" aria-hidden="true" />
              Start another draft
            </Button>
            <span className="text-sm leading-normal text-muted-foreground tabular-nums">
              <AnimatedNumber
                value={drafts.length}
                duration={180}
                format={(value) => {
                  const count = Math.round(value)
                  return `${count} ${count === 1 ? "draft" : "drafts"}`
                }}
              />
            </span>
          </div>
          <AnimatedList items={drafts} getKey={(draft) => draft.id} className="flex flex-col gap-2">
            {(draft) => (
              <Item
                variant={draft.id === activeId ? "outline" : "default"}
                render={<button type="button" aria-label={`Open ${draft.title}`} />}
                onClick={() => {
                  setActiveId(draft.id)
                }}
              >
                <ItemContent>
                  <ItemTitle>{draft.title}</ItemTitle>
                  <ItemDescription>
                    {draft.body.trim() === "" ? (
                      "Empty draft"
                    ) : (
                      <AnimatedNumber
                        value={draft.body.trim().length}
                        duration={140}
                        format={(value) => {
                          const count = Math.round(value)
                          return `${count} ${count === 1 ? "character" : "characters"}`
                        }}
                      />
                    )}
                  </ItemDescription>
                </ItemContent>
              </Item>
            )}
          </AnimatedList>
          {activeDraft === null ? null : (
            <Card>
              <CardHeader>
                <CardTitle>
                  <h4>{activeDraft.title}</h4>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex flex-col gap-2">
                  <label htmlFor="showcase-draft-title" className="text-sm font-medium">
                    Draft title
                  </label>
                  <Input
                    id="showcase-draft-title"
                    value={activeDraft.title}
                    onChange={(event) => {
                      const title = event.target.value
                      updateDraft(activeDraft.id, (draft) => {
                        return { ...draft, title }
                      })
                    }}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="showcase-draft-body" className="text-sm font-medium">
                    Draft body
                  </label>
                  <Textarea
                    id="showcase-draft-body"
                    value={activeDraft.body}
                    placeholder="Start writing…"
                    onChange={(event) => {
                      const body = event.target.value
                      updateDraft(activeDraft.id, (draft) => {
                        return { ...draft, body }
                      })
                    }}
                  />
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setActiveId(null)
                  }}
                >
                  Close draft
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    deleteDraft(activeDraft.id)
                  }}
                >
                  <Trash2Icon data-icon="inline-start" aria-hidden="true" />
                  Delete draft
                </Button>
              </CardFooter>
            </Card>
          )}
        </div>
      )}
    </AutoHeight>
  )
}

const EmptySection = () => (
  <ShowcaseSection
    id="empty"
    title="Empty"
    module="components/empty.tsx"
    description="A first-run state that explains what belongs here and offers a next step that actually creates content."
  >
    <Demo label="With an action" className="items-start">
      <DraftDemo />
    </Demo>
    <Demo label="Without an action">
      <Empty className="max-w-xl border">
        <EmptyHeader>
          <EmptyMedia>
            <ArchiveIcon className="size-5" />
          </EmptyMedia>
          <EmptyTitle>Nothing archived</EmptyTitle>
          <EmptyDescription>
            Archived notes show up here after you clear them from the list.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </Demo>
  </ShowcaseSection>
)

export { EmptySection }
