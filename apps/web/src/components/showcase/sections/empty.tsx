import { Button } from "@acme/ui/components/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@acme/ui/components/empty"
import { toast } from "@acme/ui/components/sonner"
import { ArchiveIcon, InboxIcon } from "lucide-react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const EmptySection = () => (
  <ShowcaseSection
    id="empty"
    title="Empty"
    module="components/empty.tsx"
    description="A first-run state that explains what belongs here and offers the next step."
  >
    <Demo label="With an action">
      <Empty className="max-w-xl border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <InboxIcon />
          </EmptyMedia>
          <EmptyTitle>No drafts yet</EmptyTitle>
          <EmptyDescription>Notes you start but do not publish show up here.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toast("Draft started", { description: "Your new draft is ready to edit." })
            }}
          >
            Start a draft
          </Button>
        </EmptyContent>
      </Empty>
    </Demo>
    <Demo label="Without an action">
      <Empty className="max-w-xl border">
        <EmptyHeader>
          <EmptyMedia>
            <ArchiveIcon className="size-5" />
          </EmptyMedia>
          <EmptyTitle>Nothing archived</EmptyTitle>
          <EmptyDescription>
            Archived notes show up here after you clear them from the list.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </Demo>
  </ShowcaseSection>
)

export { EmptySection }
