import { AnimatedList } from "@acme/ui/components/animated-list"
import { AnimatedNumber } from "@acme/ui/components/animated-number"
import { AutoHeight } from "@acme/ui/components/auto-height"
import { Badge } from "@acme/ui/components/badge"
import { Button } from "@acme/ui/components/button"
import { Collapsible, CollapsiblePanel } from "@acme/ui/components/collapsible"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectTrigger,
} from "@acme/ui/components/select"
import { Swap } from "@acme/ui/components/swap"
import { UserPlusIcon, XIcon } from "lucide-react"
import { useRef, useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

type Role = "owner" | "editor" | "viewer"

const roleCopy: Record<Role, string> = {
  owner: "Owners can change billing, delete the workspace and manage everyone.",
  editor: "Editors can create, edit and share notes.",
  viewer: "Viewers can read notes and leave comments.",
}

const roleLabel: Record<Role, string> = {
  owner: "Owner",
  editor: "Editor",
  viewer: "Viewer",
}

const initialMembers: { id: number; name: string; role: Role }[] = [
  { id: 1, name: "Ada Lovelace", role: "owner" },
]

const SelectSection = () => {
  const [role, setRole] = useState<Role>("editor")
  const [members, setMembers] = useState(initialMembers)
  const nextId = useRef(2)

  const invite = () => {
    const id = nextId.current
    nextId.current += 1
    setMembers((current) => [...current, { id, name: `Teammate ${id}`, role }])
  }

  const remove = (id: number) => {
    setMembers((current) => current.filter((member) => member.id !== id))
  }

  return (
    <ShowcaseSection
      id="select"
      title="Select"
      module="components/select.tsx"
      description="A single choice from a popup list, with keyboard typeahead and a real invite flow."
    >
      <Demo label="Invite a teammate" className="items-start">
        <div className="flex w-full max-w-xl flex-col">
          <div className="flex flex-col gap-2">
            <Select
              value={role}
              onValueChange={(value) => {
                if (value !== null) {
                  setRole(value)
                }
              }}
            >
              <SelectLabel className="text-sm font-medium text-foreground">Role</SelectLabel>
              <SelectTrigger aria-label="Role" />
              <SelectContent>
                <SelectItem value="owner">
                  Owner
                  <SelectItemIndicator />
                </SelectItem>
                <SelectItem value="editor">
                  Editor
                  <SelectItemIndicator />
                </SelectItem>
                <SelectItem value="viewer">
                  Viewer
                  <SelectItemIndicator />
                </SelectItem>
              </SelectContent>
            </Select>
            <AutoHeight className="w-full">
              <Swap
                swapKey={role}
                block
                contentClassName="text-xs leading-normal text-muted-foreground"
              >
                {roleCopy[role]}
              </Swap>
            </AutoHeight>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={invite}>
              <UserPlusIcon data-icon="inline-start" aria-hidden="true" />
              Invite teammate
            </Button>
            <output className="text-sm leading-normal text-muted-foreground" aria-live="polite">
              <AnimatedNumber
                value={members.length}
                duration={220}
                format={(value) => {
                  const count = Math.round(value)
                  return `${count} ${count === 1 ? "member" : "members"} in the workspace`
                }}
              />
            </output>
          </div>
          <div className="mt-4">
            <AnimatedList
              items={members}
              getKey={(member) => member.id}
              className="flex flex-col divide-y divide-border rounded-lg bg-card text-card-foreground inset-ring-1 inset-ring-foreground/10"
            >
              {(member) => (
                <div className="flex items-center gap-3 p-3">
                  <span className="min-w-0 flex-1 truncate text-sm leading-snug font-medium">
                    {member.name}
                  </span>
                  <Badge variant="secondary" size="sm">
                    {roleLabel[member.role]}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Remove ${member.name}`}
                    onClick={() => {
                      remove(member.id)
                    }}
                  >
                    <XIcon aria-hidden="true" />
                  </Button>
                </div>
              )}
            </AnimatedList>
            <Collapsible open={members.length === 0}>
              <CollapsiblePanel>
                <p className="text-sm leading-normal text-muted-foreground">
                  No teammates yet. Invite one to see the role in action.
                </p>
              </CollapsiblePanel>
            </Collapsible>
          </div>
        </div>
      </Demo>
    </ShowcaseSection>
  )
}

export { SelectSection }
