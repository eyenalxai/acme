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
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "bun:test"

test("Sheet opens from its trigger and returns focus when closed", async () => {
  const user = userEvent.setup()

  render(
    <Sheet side="left">
      <SheetTrigger render={<Button variant="outline" />}>Open navigation</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>Jump to a page.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button />}>Done</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>,
  )

  const trigger = screen.getByRole("button", { name: "Open navigation" })
  await user.click(trigger)
  expect(await screen.findByRole("dialog", { name: "Navigation" })).toBeTruthy()

  await user.click(screen.getByRole("button", { name: "Done" }))
  expect(screen.queryByRole("dialog", { name: "Navigation" })).toBeNull()
  expect(document.activeElement === trigger).toBe(true)
})
