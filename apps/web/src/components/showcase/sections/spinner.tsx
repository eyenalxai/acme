import { Button } from "@acme/ui/components/button"
import { Spinner } from "@acme/ui/components/spinner"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const SpinnerSection = () => (
  <ShowcaseSection
    id="spinner"
    title="Spinner"
    module="components/spinner.tsx"
    description="An activity indicator for a wait that is already under way."
  >
    <Demo label="Sizes">
      <Spinner aria-label="Loading small example" />
      <Spinner className="size-5" aria-label="Loading medium example" />
      <Spinner className="size-6" aria-label="Loading large example" />
    </Demo>
    <Demo label="In context">
      <Button disabled>
        <Spinner aria-hidden="true" />
        Saving changes
      </Button>
      <Button variant="outline" disabled>
        <Spinner aria-hidden="true" />
        Loading notes
      </Button>
    </Demo>
  </ShowcaseSection>
)

export { SpinnerSection }
