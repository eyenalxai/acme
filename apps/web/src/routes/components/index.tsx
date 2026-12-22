import { Link, createFileRoute } from "@tanstack/react-router"
import { ChevronRightIcon } from "lucide-react"

import { showcaseComponents } from "@/components/showcase/catalog"
import { ShowcaseLayout } from "@/components/showcase/layout"

const ComponentsPage = () => (
  <ShowcaseLayout>
    <div className="flex max-w-prose flex-col gap-3">
      <h1 className="text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
        Components
      </h1>
      <p className="text-base leading-relaxed text-pretty text-muted-foreground">
        Every component in the Acme UI kit, rendered from the same package the app uses. Pick a
        component to change settings, open surfaces, edit notes and watch the state stick.
      </p>
    </div>
    <ul className="grid gap-3 sm:grid-cols-2">
      {showcaseComponents.map(({ id, label }) => (
        <li key={id}>
          <Link
            to="/components/$component"
            params={{ component: id }}
            className="flex items-center justify-between gap-3 rounded-lg border border-border/70 px-4 py-3 text-sm font-medium transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {label}
            <ChevronRightIcon className="size-4 text-muted-foreground" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  </ShowcaseLayout>
)

const Route = createFileRoute("/components/")({
  head: () => {
    return {
      meta: [
        { title: "Components — Acme" },
        {
          name: "description",
          content: "Live examples of every component in the Acme UI kit.",
        },
      ],
    }
  },
  component: ComponentsPage,
})

export { Route }
