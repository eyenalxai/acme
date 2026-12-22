import type { SubmitEvent } from "react"

import { Badge } from "@acme/ui/components/badge"
import { Button } from "@acme/ui/components/button"
import { Input } from "@acme/ui/components/input"
import { PlusIcon, XIcon } from "lucide-react"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const initialTags = ["Design", "Frontend", "Urgent"]

const TagEditor = () => {
  const [tags, setTags] = useState(initialTags)
  const [draft, setDraft] = useState("")
  const [error, setError] = useState<string | null>(null)

  const addTag = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = draft.trim()

    if (next === "") {
      setError("Enter a tag name first.")
      return
    }

    if (tags.some((tag) => tag.toLowerCase() === next.toLowerCase())) {
      setError(`${next} is already attached.`)
      return
    }

    setTags((current) => [...current, next])
    setDraft("")
    setError(null)
  }

  const removeTag = (tag: string) => {
    setTags((current) => current.filter((entry) => entry !== tag))
    setError(null)
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="flex min-h-7 flex-wrap items-center gap-2">
        {tags.length === 0 ? (
          <p className="text-sm leading-normal text-muted-foreground">No tags yet.</p>
        ) : (
          tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="gap-1 pr-1">
              {tag}
              <button
                type="button"
                aria-label={`Remove ${tag}`}
                className="rounded-full p-0.5 text-muted-foreground transition-colors duration-150 hover:bg-foreground/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                onClick={() => {
                  removeTag(tag)
                }}
              >
                <XIcon className="size-3" aria-hidden="true" />
              </button>
            </Badge>
          ))
        )}
      </div>
      <form className="flex flex-wrap items-start gap-2" onSubmit={addTag}>
        <div className="flex min-w-48 flex-1 flex-col gap-1.5">
          <label htmlFor="showcase-badge-tag" className="sr-only">
            New tag
          </label>
          <Input
            id="showcase-badge-tag"
            value={draft}
            placeholder="Add a tag"
            aria-invalid={error !== null}
            aria-describedby={error === null ? undefined : "showcase-badge-tag-error"}
            onChange={(event) => {
              setDraft(event.target.value)
              if (error !== null) {
                setError(null)
              }
            }}
          />
          {error === null ? null : (
            <p id="showcase-badge-tag-error" className="text-xs leading-normal text-destructive">
              {error}
            </p>
          )}
        </div>
        <Button type="submit" variant="outline">
          <PlusIcon data-icon="inline-start" aria-hidden="true" />
          Add tag
        </Button>
        <Button
          type="button"
          variant="ghost"
          disabled={
            tags.length === initialTags.length &&
            tags.every((tag, index) => tag === initialTags[index])
          }
          onClick={() => {
            setTags(initialTags)
            setDraft("")
            setError(null)
          }}
        >
          Reset tags
        </Button>
      </form>
    </div>
  )
}

const BadgeSection = () => (
  <ShowcaseSection
    id="badge"
    title="Badge"
    module="components/badge.tsx"
    description="Short status and category labels in seven tones, with a removable tag demo."
  >
    <Demo label="Variants">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="info">Info</Badge>
    </Demo>
    <Demo label="Sizes">
      <Badge size="sm">Small</Badge>
      <Badge>Default</Badge>
    </Demo>
    <Demo label="Editable tags" className="items-start">
      <TagEditor />
    </Demo>
  </ShowcaseSection>
)

export { BadgeSection }
