import { useRef, useState } from "react"

import type { Draft } from "@/components/showcase/sections/empty/drafts"

import { Demo, ShowcaseSection } from "@/components/showcase/section"
import { ArchivedDrafts, DraftDemo } from "@/components/showcase/sections/empty/drafts"

const EmptySection = () => {
  const [drafts, setDrafts] = useState<Draft[]>([])
  const [archived, setArchived] = useState<Draft[]>([])
  const [activeId, setActiveId] = useState<number | null>(null)
  const nextId = useRef(1)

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

  const archiveDraft = (id: number) => {
    const draft = drafts.find((entry) => entry.id === id)
    if (!draft) {
      return
    }
    setDrafts((current) => current.filter((entry) => entry.id !== id))
    setArchived((current) => [...current, draft])
    if (activeId === id) {
      setActiveId(null)
    }
  }

  const restoreArchived = (id: number) => {
    const draft = archived.find((entry) => entry.id === id)
    if (!draft) {
      return
    }
    setArchived((current) => current.filter((entry) => entry.id !== id))
    setDrafts((current) => [...current, draft])
    setActiveId(draft.id)
  }

  const deleteArchived = (id: number) => {
    setArchived((current) => current.filter((draft) => draft.id !== id))
  }

  return (
    <ShowcaseSection
      id="empty"
      title="Empty"
      module="components/empty.tsx"
      description="A first-run state that explains what belongs here and offers a next step that actually creates content."
    >
      <Demo label="With an action" className="items-start">
        <DraftDemo
          activeId={activeId}
          drafts={drafts}
          onActiveIdChange={setActiveId}
          onArchiveDraft={archiveDraft}
          onDeleteDraft={deleteDraft}
          onStartDraft={startDraft}
          onUpdateDraft={updateDraft}
        />
      </Demo>
      <Demo label="Archived" className="items-start">
        <ArchivedDrafts
          archived={archived}
          onDeleteArchived={deleteArchived}
          onRestoreArchived={restoreArchived}
        />
      </Demo>
    </ShowcaseSection>
  )
}

export { EmptySection }
