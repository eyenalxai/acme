import type { SubmitEvent } from "react"

import { Button } from "@acme/ui/components/button"
import { Textarea } from "@acme/ui/components/textarea"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const maxLength = 280

const TextareaSection = () => {
  const [draft, setDraft] = useState(
    "Shipped the new sidebar, fixed the card footer, and made every demo on this page live.",
  )
  const [savedDraft, setSavedDraft] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = draft.trim()

    if (trimmed === "") {
      setError("Write a release note before saving.")
      return
    }

    if (draft.length > maxLength) {
      setError(`Shorten the note by ${draft.length - maxLength} characters.`)
      return
    }

    setSavedDraft(trimmed)
    setError(null)
  }

  return (
    <ShowcaseSection
      id="textarea"
      title="Textarea"
      module="components/textarea.tsx"
      description="Multi-line writing that grows with its content and validates on submit."
    >
      <Demo label="Release note" className="items-start">
        <form className="flex w-full max-w-xl flex-col gap-3" onSubmit={submit}>
          <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor="showcase-release-note" className="text-sm font-medium">
                Release note
              </label>
              <span
                className={
                  draft.length > maxLength
                    ? "text-xs leading-normal text-destructive tabular-nums"
                    : "text-xs leading-normal text-muted-foreground tabular-nums"
                }
                aria-live="polite"
              >
                {draft.length} / {maxLength}
              </span>
            </div>
            <Textarea
              id="showcase-release-note"
              autoResize
              value={draft}
              aria-invalid={error !== null}
              aria-describedby={error === null ? undefined : "showcase-release-note-error"}
              onChange={(event) => {
                setDraft(event.target.value)
                if (error !== null) {
                  setError(null)
                }
              }}
            />
            {error === null ? null : (
              <p
                id="showcase-release-note-error"
                className="text-xs leading-normal text-destructive"
              >
                {error}
              </p>
            )}
            <p className="text-xs leading-normal text-muted-foreground">
              Saved notes appear below with their character count.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button type="submit" size="sm">
              Save release note
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setDraft("")
                setError(null)
                setSavedDraft(null)
              }}
            >
              Clear
            </Button>
          </div>
          {savedDraft === null ? null : (
            <output
              className="rounded-lg border bg-card p-3 text-sm leading-normal text-card-foreground"
              aria-live="polite"
            >
              <span className="block text-xs leading-normal text-muted-foreground">
                Saved · {savedDraft.length} characters
              </span>
              <span className="mt-1 block whitespace-pre-wrap">{savedDraft}</span>
            </output>
          )}
        </form>
      </Demo>
    </ShowcaseSection>
  )
}

export { TextareaSection }
