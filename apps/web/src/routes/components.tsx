import { createFileRoute } from "@tanstack/react-router"

import { ShowcasePage } from "@/components/showcase/page"

const Route = createFileRoute("/components")({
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
  component: ShowcasePage,
})

export { Route }
