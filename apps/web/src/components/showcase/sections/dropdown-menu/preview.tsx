import { Badge } from "@acme/ui/components/badge"
import { Button } from "@acme/ui/components/button"
import { Collapsible, CollapsiblePanel } from "@acme/ui/components/collapsible"
import { Swap } from "@acme/ui/components/swap"

import type { Project } from "@/components/showcase/sections/dropdown-menu/project"

import { densityLabel, densityPadding } from "@/components/showcase/sections/dropdown-menu/project"

const ProjectPreview = ({ project, onClose }: { project: Project; onClose: () => void }) => (
  <div className="overflow-hidden rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10">
    <div className="flex flex-wrap items-center gap-2 border-b px-4 py-3">
      <span className="text-sm leading-snug font-medium">{project.name}</span>
      <Badge variant={project.location === "Inbox" ? "info" : "secondary"} size="sm">
        {project.location}
      </Badge>
      <Badge variant="outline" size="sm">
        {densityLabel[project.density]}
      </Badge>
      <Collapsible open={project.open} orientation="horizontal">
        <CollapsiblePanel className="shrink-0">
          <Badge variant="success" size="sm">
            Open
          </Badge>
        </CollapsiblePanel>
      </Collapsible>
    </div>
    <div className="flex min-h-40">
      <Collapsible open={project.showSidebar} orientation="horizontal">
        <CollapsiblePanel className="shrink-0">
          <div className="flex w-24 shrink-0 flex-col gap-1.5 border-r bg-muted/40 p-2">
            <span className="h-2 w-12 rounded-full bg-foreground/20" />
            <span className="h-2 w-16 rounded-full bg-foreground/10" />
            <span className="h-2 w-10 rounded-full bg-foreground/10" />
          </div>
        </CollapsiblePanel>
      </Collapsible>
      <div className="flex min-w-0 flex-1 flex-col">
        <Collapsible open={project.showStatusBar}>
          <CollapsiblePanel>
            <div className="flex items-center justify-between border-b bg-muted/30 px-3 py-1 text-xs leading-normal text-muted-foreground">
              <span>main</span>
              <span>Saved</span>
            </div>
          </CollapsiblePanel>
        </Collapsible>
        <div className={densityPadding[project.density]}>
          <Swap swapKey={project.open} block>
            <p className="text-sm leading-snug font-medium">
              {project.open ? "Project workspace" : "Project preview"}
            </p>
            <p className="mt-1 text-sm leading-normal text-muted-foreground">
              {project.open
                ? `${project.name} is open. Close it to return to the preview.`
                : "Change the menu settings to update this preview."}
            </p>
          </Swap>
          <div className="mt-3 flex flex-col gap-2">
            <span className="h-2 w-full rounded-full bg-foreground/10" />
            <span className="h-2 w-4/5 rounded-full bg-foreground/10" />
            <span className="h-2 w-2/3 rounded-full bg-foreground/10" />
          </div>
        </div>
        <Collapsible open={project.open}>
          <CollapsiblePanel className="mt-auto">
            <div className="px-3 pb-3">
              <Button variant="outline" size="sm" onClick={onClose}>
                Close project
              </Button>
            </div>
          </CollapsiblePanel>
        </Collapsible>
      </div>
    </div>
  </div>
)

export { ProjectPreview }
