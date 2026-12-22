import { Separator } from "@acme/ui/components/separator"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const SeparatorSection = () => (
  <ShowcaseSection
    id="separator"
    title="Separator"
    module="components/separator.tsx"
    description="A divider between groups of content, horizontal by default and vertical in a row."
  >
    <Demo label="Horizontal" className="items-start">
      <div className="w-full max-w-lg">
        <p className="text-sm">Notes are stored in Postgres.</p>
        <Separator className="my-4" />
        <p className="text-sm text-muted-foreground">Sync runs after each save.</p>
      </div>
    </Demo>
    <Demo label="Vertical">
      <div className="flex h-10 items-center gap-4 text-sm">
        <span>Autosave on</span>
        <Separator orientation="vertical" />
        <span>Private workspace</span>
        <Separator orientation="vertical" />
        <span className="text-muted-foreground">Updated just now</span>
      </div>
    </Demo>
  </ShowcaseSection>
)

export { SeparatorSection }
