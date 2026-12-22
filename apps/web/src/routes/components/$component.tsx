import { createFileRoute, getRouteApi, notFound } from "@tanstack/react-router"

import { findShowcaseComponent } from "@/components/showcase/catalog"
import { ShowcaseLayout } from "@/components/showcase/layout"

const componentRoute = getRouteApi("/components/$component")

const ComponentPage = () => {
  const { component: componentId } = componentRoute.useParams()
  const component = findShowcaseComponent(componentId)

  if (!component) {
    return null
  }

  return (
    <ShowcaseLayout active={component}>
      <component.Section />
    </ShowcaseLayout>
  )
}

const Route = createFileRoute("/components/$component")({
  beforeLoad: ({ params }) => (findShowcaseComponent(params.component) ? {} : notFound()),
  head: ({ params }) => {
    const component = findShowcaseComponent(params.component)
    return {
      meta: [
        { title: component ? `${component.label} — Acme` : "Components — Acme" },
        {
          name: "description",
          content: component
            ? `Live examples of the ${component.label} component in the Acme UI kit.`
            : "Live examples of every component in the Acme UI kit.",
        },
      ],
    }
  },
  component: ComponentPage,
})

export { Route }
