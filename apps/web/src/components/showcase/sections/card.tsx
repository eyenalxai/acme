import { Button } from "@acme/ui/components/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@acme/ui/components/card"
import { MoreHorizontalIcon } from "lucide-react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const CardSection = () => (
  <ShowcaseSection
    id="card"
    title="Card"
    module="components/card.tsx"
    description="A surface for one grouped piece of content, with header, actions, body and footer."
  >
    <Demo label="Default and compact" className="grid items-stretch gap-4 sm:grid-cols-2">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>
            <h3>Weekly planning</h3>
          </CardTitle>
          <CardDescription>Keep the team aligned before Monday.</CardDescription>
          <CardAction>
            <Button variant="ghost" size="icon-sm" aria-label="Planning options">
              <MoreHorizontalIcon />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p>Draft the agenda, gather open decisions and share notes before the meeting.</p>
        </CardContent>
        <CardFooter className="gap-2">
          <Button size="sm">Open board</Button>
          <Button variant="ghost" size="sm">
            Share board
          </Button>
        </CardFooter>
      </Card>
      <Card size="sm" className="w-full">
        <CardHeader>
          <CardTitle>
            <h3>Storage</h3>
          </CardTitle>
          <CardDescription>2.4 GB of 5 GB used</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Notes and attachments count toward the workspace limit.
          </p>
        </CardContent>
        <CardFooter>
          <Button variant="outline" size="sm">
            Manage storage
          </Button>
        </CardFooter>
      </Card>
    </Demo>
  </ShowcaseSection>
)

export { CardSection }
