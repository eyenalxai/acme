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
import { FolderOpenIcon, PencilIcon, Trash2Icon } from "lucide-react"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const actionLabels: Record<string, string> = {
  "open-project": "Open project",
  "rename-project": "Rename project",
  "move-inbox": "Moved to Inbox",
  "move-archive": "Moved to Archive",
  "delete-project": "Delete project",
}

const densityLabel = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

const DropdownMenuSection = () => {
  const [lastAction, setLastAction] = useState("No action chosen")

  return (
    <ShowcaseSection
      id="dropdown-menu"
      title="Dropdown menu"
      module="components/dropdown-menu.tsx"
      description="Actions and settings in a menu, with groups, checkboxes, radio choices, shortcuts and submenus."
    >
      <Demo label="Project actions">
        <DropdownMenu
          onAction={(value) => {
            setLastAction(actionLabels[value] ?? value)
          }}
          onCheckedChange={(checked, details) => {
            const label = details.value === "show-sidebar" ? "Show sidebar" : "Show status bar"
            setLastAction(`${label} ${checked ? "on" : "off"}`)
          }}
          onValueChange={(value) => {
            setLastAction(`Density: ${densityLabel(value)}`)
          }}
        >
          <DropdownMenuTrigger render={<Button variant="outline" />}>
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
              <DropdownMenuItem value="duplicate-project" disabled>
                Duplicate project
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem value="show-sidebar" defaultChecked>
              Show sidebar
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem value="show-status-bar">
              Show status bar
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup defaultValue="comfortable" name="density">
              <DropdownMenuLabel>Density</DropdownMenuLabel>
              <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="spacious">Spacious</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem value="move-inbox">Inbox</DropdownMenuItem>
                <DropdownMenuItem value="move-archive">Archive</DropdownMenuItem>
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
        <output className="text-sm text-muted-foreground" aria-live="polite">
          Last action: {lastAction}
        </output>
      </Demo>
    </ShowcaseSection>
  )
}

export { DropdownMenuSection }
