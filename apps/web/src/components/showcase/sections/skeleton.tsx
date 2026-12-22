import { Skeleton } from "@acme/ui/components/skeleton"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const SkeletonSection = () => (
  <ShowcaseSection
    id="skeleton"
    title="Skeleton"
    module="components/skeleton.tsx"
    description="A placeholder that holds the layout while content loads."
  >
    <Demo label="Loading card">
      <output
        aria-label="Loading note preview"
        className="block w-full max-w-sm rounded-xl bg-card p-4 text-card-foreground ring-1 ring-foreground/10"
      >
        <div className="flex items-center gap-3">
          <Skeleton className="size-9 shrink-0 rounded-full" aria-hidden="true" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3 w-24" aria-hidden="true" />
            <Skeleton className="h-3 w-16" aria-hidden="true" />
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <Skeleton className="h-3 w-full" aria-hidden="true" />
          <Skeleton className="h-3 w-4/5" aria-hidden="true" />
        </div>
      </output>
    </Demo>
  </ShowcaseSection>
)

export { SkeletonSection }
