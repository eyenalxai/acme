import { Button } from "@acme/ui/components/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@acme/ui/components/item"
import { BellIcon, FileTextIcon } from "lucide-react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const noteImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23e4e4e7'/%3E%3Crect x='8' y='9' width='24' height='3' rx='1.5' fill='%2371717a'/%3E%3Crect x='8' y='17' width='18' height='3' rx='1.5' fill='%23a1a1aa'/%3E%3Crect x='8' y='25' width='21' height='3' rx='1.5' fill='%23a1a1aa'/%3E%3C/svg%3E"

const ItemSection = () => (
  <ShowcaseSection
    id="item"
    title="Item"
    module="components/item.tsx"
    description="Rows for lists and search results, with media, metadata and actions that stay aligned."
  >
    <Demo label="Default, outline and muted">
      <ItemGroup className="max-w-xl">
        <Item render={<a href="#item" aria-label="Open quarterly roadmap" />}>
          <ItemMedia variant="icon">
            <FileTextIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Quarterly roadmap</ItemTitle>
            <ItemDescription>Edited by Ada 2 hours ago</ItemDescription>
          </ItemContent>
        </Item>
        <ItemSeparator />
        <Item variant="outline" size="sm">
          <ItemMedia variant="image">
            <img src={noteImage} alt="" width={40} height={40} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Morning pages</ItemTitle>
            <ItemDescription>Three tasks for today</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="xs">
              Open note
            </Button>
          </ItemActions>
        </Item>
        <Item variant="muted" size="xs">
          <ItemMedia>
            <BellIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Weekly review reminder</ItemTitle>
            <ItemDescription>Fridays at 16:00</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    </Demo>
    <Demo label="Header and footer" className="items-start">
      <Item variant="outline" className="max-w-xl flex-col items-stretch gap-3">
        <ItemHeader>
          <span className="text-xs font-medium text-muted-foreground">Pinned note</span>
          <span className="text-xs text-muted-foreground">2 min read</span>
        </ItemHeader>
        <ItemContent>
          <ItemTitle>Launch checklist</ItemTitle>
          <ItemDescription>
            Confirm the release notes, rotate the signing key and notify the support team.
          </ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="text-xs text-muted-foreground">Shared with 3 people</span>
          <Button variant="ghost" size="xs">
            View checklist
          </Button>
        </ItemFooter>
      </Item>
    </Demo>
  </ShowcaseSection>
)

export { ItemSection }
