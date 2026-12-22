import type { SubmitEvent } from "react"

import { AnimatedList } from "@acme/ui/components/animated-list"
import { AutoSize } from "@acme/ui/components/auto-size"
import { Button } from "@acme/ui/components/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@acme/ui/components/dropdown-menu"
import { Swap } from "@acme/ui/components/swap"
import {
  ArchiveIcon,
  CopyIcon,
  FolderOpenIcon,
  InboxIcon,
  PencilIcon,
  Trash2Icon,
} from "lucide-react"
import { useState } from "react"

import type { Density, Project } from "@/components/showcase/sections/dropdown-menu/project"

import { Demo, ShowcaseSection } from "@/components/showcase/section"
import { ProjectPreview } from "@/components/showcase/sections/dropdown-menu/preview"
import { initialProjects, isDensity } from "@/components/showcase/sections/dropdown-menu/project"
import { RenameDialog } from "@/components/showcase/sections/dropdown-menu/rename-dialog"

const DropdownMenuSection = () => {
  const [projects, setProjects] = useState(initialProjects)
  const [activeId, setActiveId] = useState(1)
  const [renameOpen, setRenameOpen] = useState(false)
  const [renameDraft, setRenameDraft] = useState("")
  const [deletedProject, setDeletedProject] = useState<Project | null>(null)

  const active = projects.find((project) => project.id === activeId) ?? projects[0] ?? null

  const updateActive = (update: (project: Project) => Project) => {
    if (active === null) {
      return
    }
    setProjects((current) =>
      current.map((project) => (project.id === active.id ? update(project) : project)),
    )
  }

  const handleAction = (value: string) => {
    if (active === null) {
      return
    }

    if (value === "open-project") {
      updateActive((project) => {
        return { ...project, open: true }
      })
    } else if (value === "rename-project") {
      setRenameDraft(active.name)
      setRenameOpen(true)
    } else if (value === "duplicate-project") {
      const nextId = Math.max(0, ...projects.map((project) => project.id)) + 1
      const copy: Project = {
        ...active,
        id: nextId,
        name: `${active.name} copy`,
        open: false,
      }
      setProjects((current) => [...current, copy])
      setActiveId(nextId)
    } else if (value === "move-inbox") {
      updateActive((project) => {
        return { ...project, location: "Inbox" }
      })
    } else if (value === "move-archive") {
      updateActive((project) => {
        return { ...project, location: "Archive" }
      })
    } else if (value === "delete-project") {
      const remaining = projects.filter((project) => project.id !== active.id)
      setDeletedProject(active)
      setProjects(remaining)
      setActiveId(remaining[0]?.id ?? 0)
    }
  }

  const undoDelete = () => {
    if (deletedProject === null) {
      return
    }
    setProjects((current) => [...current, deletedProject])
    setActiveId(deletedProject.id)
    setDeletedProject(null)
  }

  const restoreSamples = () => {
    setProjects(initialProjects)
    setActiveId(1)
    setDeletedProject(null)
  }

  const submitRename = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = renameDraft.trim()
    if (next !== "") {
      updateActive((project) => {
        return { ...project, name: next }
      })
    }
    setRenameOpen(false)
  }

  const setDensity = (value: string) => {
    if (isDensity(value)) {
      const density: Density = value
      updateActive((project) => {
        return { ...project, density }
      })
    }
  }

  return (
    <ShowcaseSection
      id="dropdown-menu"
      title="Dropdown"
      module="components/dropdown-menu.tsx"
      description="Actions and settings in a menu, with aligned items, groups, checkboxes, radio choices, shortcuts and submenus that drive a live project preview."
    >
      <Demo label="Project actions" className="items-start">
        <div className="flex w-full max-w-xl flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <DropdownMenu
              onAction={handleAction}
              onCheckedChange={(checked, details) => {
                if (details.value === "show-sidebar") {
                  updateActive((project) => {
                    return { ...project, showSidebar: checked }
                  })
                } else if (details.value === "show-status-bar") {
                  updateActive((project) => {
                    return { ...project, showStatusBar: checked }
                  })
                }
              }}
              onValueChange={setDensity}
            >
              <DropdownMenuTrigger render={<Button variant="outline" disabled={active === null} />}>
                Project actions
              </DropdownMenuTrigger>
              <DropdownMenuContent className="min-w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Project</DropdownMenuLabel>
                  <DropdownMenuItem value="open-project" shortcut="mod+o">
                    <FolderOpenIcon aria-hidden="true" />
                    Open project
                  </DropdownMenuItem>
                  <DropdownMenuItem value="rename-project">
                    <PencilIcon aria-hidden="true" />
                    Rename project
                  </DropdownMenuItem>
                  <DropdownMenuItem value="duplicate-project" shortcut="mod+d">
                    <CopyIcon aria-hidden="true" />
                    Duplicate project
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  value="show-sidebar"
                  checked={active?.showSidebar ?? false}
                >
                  Show sidebar
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  value="show-status-bar"
                  checked={active?.showStatusBar ?? false}
                >
                  Show status bar
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value={active?.density ?? "comfortable"} name="density">
                  <DropdownMenuLabel>Density</DropdownMenuLabel>
                  <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="spacious">Spacious</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <InboxIcon aria-hidden="true" />
                    Move to
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem value="move-inbox">
                      <InboxIcon aria-hidden="true" />
                      Inbox
                    </DropdownMenuItem>
                    <DropdownMenuItem value="move-archive">
                      <ArchiveIcon aria-hidden="true" />
                      Archive
                    </DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuSeparator />
                <DropdownMenuItem value="delete-project" destructive>
                  <Trash2Icon aria-hidden="true" />
                  Delete project
                  <DropdownMenuShortcut>Del</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <AnimatedList
              items={projects}
              getKey={(project) => project.id}
              orientation="horizontal"
              className="flex flex-wrap items-center gap-2"
            >
              {(project) => (
                <Button
                  size="xs"
                  variant={project.id === active?.id ? "secondary" : "ghost"}
                  aria-pressed={project.id === active?.id}
                  onClick={() => {
                    setActiveId(project.id)
                  }}
                >
                  {project.name}
                </Button>
              )}
            </AnimatedList>
          </div>
          <AutoSize className="w-full">
            <Swap swapKey={deletedProject === null ? "none" : deletedProject.id} block>
              {deletedProject === null ? null : (
                <div className="flex items-center justify-between gap-3 rounded-lg border bg-card px-3 py-2 text-sm">
                  <span className="text-muted-foreground">
                    Deleted{" "}
                    <span className="font-medium text-foreground">{deletedProject.name}</span>
                  </span>
                  <Button variant="outline" size="xs" onClick={undoDelete}>
                    Undo delete
                  </Button>
                </div>
              )}
            </Swap>
          </AutoSize>
          <Swap swapKey={active === null ? "none" : active.id} block>
            {active === null ? (
              <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed p-6 text-center">
                <p className="text-sm leading-normal text-muted-foreground">
                  No projects left in the workspace.
                </p>
                <Button variant="outline" size="sm" onClick={restoreSamples}>
                  Restore sample projects
                </Button>
              </div>
            ) : (
              <ProjectPreview
                project={active}
                onClose={() => {
                  updateActive((project) => {
                    return { ...project, open: false }
                  })
                }}
              />
            )}
          </Swap>
        </div>
      </Demo>
      <RenameDialog
        open={renameOpen}
        name={renameDraft}
        onNameChange={setRenameDraft}
        onOpenChange={setRenameOpen}
        onSubmit={submitRename}
      />
    </ShowcaseSection>
  )
}

export { DropdownMenuSection }
