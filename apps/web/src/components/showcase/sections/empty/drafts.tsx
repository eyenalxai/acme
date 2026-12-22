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
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@acme/ui/components/item"
import { Swap } from "@acme/ui/components/swap"
import { Textarea } from "@acme/ui/components/textarea"
import { ArchiveIcon, InboxIcon, PlusIcon, RotateCcwIcon, Trash2Icon } from "lucide-react"

type Draft = {
  id: number
  title: string
  body: string
}

const draftDescription = (draft: Draft) =>
  draft.body.trim() === "" ? (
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
  )

type DraftDemoProps = {
  drafts: Draft[]
  activeId: number | null
  onActiveIdChange: (id: number | null) => void
  onArchiveDraft: (id: number) => void
  onDeleteDraft: (id: number) => void
  onStartDraft: () => void
  onUpdateDraft: (id: number, update: (draft: Draft) => Draft) => void
}

const DraftDemo = ({
  drafts,
  activeId,
  onActiveIdChange,
  onArchiveDraft,
  onDeleteDraft,
  onStartDraft,
  onUpdateDraft,
}: DraftDemoProps) => {
  const activeDraft = drafts.find((draft) => draft.id === activeId) ?? null

  return (
    <AutoHeight className="w-full max-w-xl">
      <Swap swapKey={drafts.length === 0 ? "empty" : "list"} block>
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
              <Button variant="outline" size="sm" onClick={onStartDraft}>
                <PlusIcon data-icon="inline-start" aria-hidden="true" />
                Start a draft
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <div className="flex w-full flex-col">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" size="sm" onClick={onStartDraft}>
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
              <AnimatedList
                items={drafts}
                getKey={(draft) => draft.id}
                className="flex flex-col gap-2"
              >
                {(draft) => (
                  <Item
                    variant={draft.id === activeId ? "outline" : "default"}
                    render={<button type="button" aria-label={`Open ${draft.title}`} />}
                    onClick={() => {
                      onActiveIdChange(draft.id)
                    }}
                  >
                    <ItemContent>
                      <ItemTitle>{draft.title}</ItemTitle>
                      <ItemDescription>{draftDescription(draft)}</ItemDescription>
                    </ItemContent>
                  </Item>
                )}
              </AnimatedList>
            </div>
            <Swap swapKey={activeDraft === null ? "closed" : "open"} block>
              {activeDraft === null ? null : (
                <Card className="mt-4">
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
                          onUpdateDraft(activeDraft.id, (draft) => {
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
                          onUpdateDraft(activeDraft.id, (draft) => {
                            return { ...draft, body }
                          })
                        }}
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="flex-wrap gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        onActiveIdChange(null)
                      }}
                    >
                      Close draft
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onArchiveDraft(activeDraft.id)
                      }}
                    >
                      <ArchiveIcon data-icon="inline-start" aria-hidden="true" />
                      Archive draft
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        onDeleteDraft(activeDraft.id)
                      }}
                    >
                      <Trash2Icon data-icon="inline-start" aria-hidden="true" />
                      Delete draft
                    </Button>
                  </CardFooter>
                </Card>
              )}
            </Swap>
          </div>
        )}
      </Swap>
    </AutoHeight>
  )
}

type ArchivedDraftsProps = {
  archived: Draft[]
  onDeleteArchived: (id: number) => void
  onRestoreArchived: (id: number) => void
}

const ArchivedDrafts = ({ archived, onDeleteArchived, onRestoreArchived }: ArchivedDraftsProps) => (
  <AutoHeight className="w-full max-w-xl">
    <Swap swapKey={archived.length === 0 ? "empty" : "list"} block>
      {archived.length === 0 ? (
        <Empty className="w-full border">
          <EmptyHeader>
            <EmptyMedia>
              <ArchiveIcon className="size-5" />
            </EmptyMedia>
            <EmptyTitle>Nothing archived</EmptyTitle>
            <EmptyDescription>Drafts you archive from the list show up here.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <AnimatedList items={archived} getKey={(draft) => draft.id} className="flex flex-col gap-2">
          {(draft) => (
            <Item variant="muted" className="pr-2">
              <ItemContent>
                <ItemTitle>{draft.title}</ItemTitle>
                <ItemDescription>{draftDescription(draft)}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => {
                    onRestoreArchived(draft.id)
                  }}
                >
                  <RotateCcwIcon data-icon="inline-start" aria-hidden="true" />
                  Restore
                </Button>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label={`Delete archived ${draft.title}`}
                  onClick={() => {
                    onDeleteArchived(draft.id)
                  }}
                >
                  <Trash2Icon aria-hidden="true" />
                </Button>
              </ItemActions>
            </Item>
          )}
        </AnimatedList>
      )}
    </Swap>
  </AutoHeight>
)

export { ArchivedDrafts, DraftDemo }
export type { Draft }
