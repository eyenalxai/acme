import type { SubmitEvent } from "react"

import { AnimatedNumber } from "@acme/ui/components/animated-number"
import { Button } from "@acme/ui/components/button"
import { Collapsible, CollapsiblePanel } from "@acme/ui/components/collapsible"
import { Textarea } from "@acme/ui/components/textarea"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const maxLength = 280

const TextareaSection = () => {
  const [draft, setDraft] = useState(
    "Shipped the new sidebar, fixed the card footer, and made every demo on this page live.",
  )
  const [savedDraft, setSavedDraft] = useState("")
  const [savedOpen, setSavedOpen] = useState(false)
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
    setSavedOpen(true)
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
        <form className="flex w-full max-w-xl flex-col" onSubmit={submit}>
          <div className="flex flex-col">
            <div className="mb-2 flex items-baseline justify-between gap-3">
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
                <AnimatedNumber
                  value={draft.length}
                  duration={140}
                  format={(value) => `${Math.round(value)} / ${maxLength}`}
                />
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
            <Collapsible open={error !== null}>
              <CollapsiblePanel>
                <p
                  id="showcase-release-note-error"
                  className="pt-2 text-xs leading-normal text-destructive"
                >
                  {error}
                </p>
              </CollapsiblePanel>
            </Collapsible>
            <p className="pt-2 text-xs leading-normal text-muted-foreground">
              Saved notes appear below with their character count.
            </p>
          </div>
          <div className="mt-3 flex items-center gap-3">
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
                setSavedOpen(false)
              }}
            >
              Clear
            </Button>
          </div>
          <Collapsible open={savedOpen}>
            <CollapsiblePanel>
              <div className="pt-3">
                <output
                  className="block rounded-lg border bg-card p-3 text-sm leading-normal text-card-foreground"
                  aria-live="polite"
                >
                  <span className="block text-xs leading-normal text-muted-foreground">
                    <AnimatedNumber
                      value={savedDraft.length}
                      format={(value) => {
                        const count = Math.round(value)
                        return `Saved · ${count} ${count === 1 ? "character" : "characters"}`
                      }}
                    />
                  </span>
                  <span className="mt-1 block whitespace-pre-wrap">{savedDraft}</span>
                </output>
              </div>
            </CollapsiblePanel>
          </Collapsible>
        </form>
      </Demo>
    </ShowcaseSection>
  )
}

export { TextareaSection }
