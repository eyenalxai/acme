import { Button } from "@acme/ui/components/button"
import { Separator } from "@acme/ui/components/separator"
import { Columns2Icon, Rows2Icon } from "lucide-react"
import { useRef, useState } from "react"
import { flushSync } from "react-dom"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const layouts = [
  { icon: Columns2Icon, label: "Side by side", value: "row" },
  { icon: Rows2Icon, label: "Stacked", value: "col" },
] as const

type Layout = (typeof layouts)[number]["value"]

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => void
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

const SeparatorSection = () => {
  const [layout, setLayout] = useState<Layout>("row")
  const pendingLayoutRef = useRef<Layout | null>(null)

  const changeLayout = (next: Layout) => {
    const target = pendingLayoutRef.current ?? layout
    if (next === target) {
      return
    }
    pendingLayoutRef.current = next
    const doc = document as ViewTransitionDocument
    if (typeof doc.startViewTransition !== "function" || prefersReducedMotion()) {
      setLayout(next)
      pendingLayoutRef.current = null
      return
    }
    doc.startViewTransition(() => {
      // oxlint-disable-next-line node/no-sync -- View Transitions capture the updated DOM inside a synchronous callback.
      flushSync(() => {
        setLayout(next)
        pendingLayoutRef.current = null
      })
    })
  }

  return (
    <ShowcaseSection
      id="separator"
      title="Separator"
      module="components/separator.tsx"
      description="A divider between groups of content that switches between a vertical split and a horizontal stack."
    >
      <Demo label="Split layout" className="items-start">
        <div className="flex w-full max-w-xl flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {layouts.map(({ icon: Icon, label, value }) => (
              <Button
                key={value}
                size="xs"
                variant={layout === value ? "secondary" : "outline"}
                aria-pressed={layout === value}
                onClick={() => {
                  changeLayout(value)
                }}
              >
                <Icon data-icon="inline-start" aria-hidden="true" />
                {label}
              </Button>
            ))}
          </div>
          <div
            className={
              layout === "row"
                ? "flex min-h-28 w-full items-stretch rounded-lg bg-card text-card-foreground ring-1 ring-foreground/10"
                : "flex min-h-28 w-full flex-col rounded-lg bg-card text-card-foreground ring-1 ring-foreground/10"
            }
          >
            <div className="flex-1 p-4" style={{ viewTransitionName: "separator-draft" }}>
              <p className="text-sm leading-snug font-medium">Draft</p>
              <p className="mt-1 text-sm leading-normal text-muted-foreground">
                Notes waiting for review.
              </p>
            </div>
            <Separator
              orientation={layout === "row" ? "vertical" : "horizontal"}
              style={{ viewTransitionName: "separator-divider" }}
            />
            <div className="flex-1 p-4" style={{ viewTransitionName: "separator-published" }}>
              <p className="text-sm leading-snug font-medium">Published</p>
              <p className="mt-1 text-sm leading-normal text-muted-foreground">
                Notes everyone can read.
              </p>
            </div>
          </div>
        </div>
      </Demo>
    </ShowcaseSection>
  )
}

export { SeparatorSection }
