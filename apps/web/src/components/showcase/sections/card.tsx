import { Demo, ShowcaseSection } from "@/components/showcase/section"
import { WeeklyPlanningCard } from "@/components/showcase/sections/card/planning"
import { StorageCard } from "@/components/showcase/sections/card/storage"

const CardSection = () => (
  <ShowcaseSection
    id="card"
    title="Card"
    module="components/card.tsx"
    description="A surface for one grouped piece of content, with working task and storage demos whose footers stay aligned."
  >
    <Demo label="Default and compact" className="grid items-stretch gap-4 sm:grid-cols-2">
      <WeeklyPlanningCard />
      <StorageCard />
    </Demo>
  </ShowcaseSection>
)

export { CardSection }
