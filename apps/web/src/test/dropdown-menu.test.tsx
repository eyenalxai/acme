import { Button } from "@acme/ui/components/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@acme/ui/components/dropdown-menu"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "bun:test"

test("DropdownMenu opens from its trigger and runs a selected item action", async () => {
  const user = userEvent.setup()
  const actions: string[] = []

  render(
    <DropdownMenu
      onAction={(value) => {
        actions.push(value)
      }}
    >
      <DropdownMenuTrigger render={<Button />}>Actions</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Edit</DropdownMenuLabel>
          <DropdownMenuItem value="rename">Rename</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem value="archive">Archive</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  )

  await user.click(screen.getByRole("button", { name: "Actions" }))
  expect(await screen.findByRole("menu")).toBeTruthy()
  await user.click(await screen.findByRole("menuitem", { name: "Rename" }))
  expect(actions).toEqual(["rename"])
})

test("DropdownMenu checkbox and radio items report their new values", async () => {
  const user = userEvent.setup()
  const checked: boolean[] = []
  const values: string[] = []
  const groupValues: string[] = []

  render(
    <DropdownMenu
      onCheckedChange={(value) => {
        checked.push(value)
      }}
      onValueChange={(value) => {
        values.push(value)
      }}
    >
      <DropdownMenuTrigger render={<Button />}>View</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem value="minimap" defaultChecked>
          Minimap
        </DropdownMenuCheckboxItem>
        <DropdownMenuRadioGroup
          defaultValue="bottom"
          onValueChange={(value) => {
            groupValues.push(value)
          }}
        >
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>,
  )

  await user.click(screen.getByRole("button", { name: "View" }))
  await user.click(await screen.findByRole("menuitemcheckbox", { name: "Minimap" }))
  expect(checked).toEqual([false])

  await user.click(await screen.findByRole("menuitemradio", { name: "Top" }))
  expect(values).toEqual(["top"])
  expect(groupValues).toEqual(["top"])
})
