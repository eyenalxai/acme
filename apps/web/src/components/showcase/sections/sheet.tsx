import { Button } from "@acme/ui/components/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@acme/ui/components/sheet"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const sheetSides = ["left", "right", "top", "bottom"] as const

const SheetSection = () => (
  <ShowcaseSection
    id="sheet"
    title="Sheet"
    module="components/sheet.tsx"
    description="A panel that slides in from any edge, closes with Escape or a press outside, and returns focus when it goes."
  >
    <Demo label="Open from an edge">
      {sheetSides.map((side) => (
        <Sheet key={side} side={side}>
          <SheetTrigger render={<Button variant="outline" />}>Open {side} sheet</SheetTrigger>
          <SheetContent showCloseButton={side !== "bottom"}>
            <SheetHeader>
              <SheetTitle>Sheet from {side}</SheetTitle>
              <SheetDescription>
                This panel renders above the page and returns focus when it closes.
              </SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-2 px-4 text-sm">
              <p>Use a sheet for a task that needs context from the page behind it.</p>
              <p className="text-muted-foreground">
                The panel keeps its side, backdrop and motion while the content changes.
              </p>
            </div>
            <SheetFooter>
              <SheetClose render={<Button />}>Done</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </Demo>
  </ShowcaseSection>
)

export { SheetSection }
