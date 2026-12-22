import { Button } from "@acme/ui/components/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@acme/ui/components/tooltip"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "bun:test"

test("Tooltip opens on keyboard focus and closes on Escape", async () => {
  const user = userEvent.setup()

  render(
    <Tooltip>
      <TooltipTrigger render={<Button>Share</Button>} />
      <TooltipContent>Anyone with the link</TooltipContent>
    </Tooltip>,
  )

  const trigger = screen.getByRole("button", { name: "Share" })
  await user.tab()
  expect(document.activeElement === trigger).toBe(true)

  const tooltip = await screen.findByRole("tooltip")
  expect(tooltip.textContent).toContain("Anyone with the link")

  await user.keyboard("{Escape}")
  expect(screen.queryByRole("tooltip")).toBeNull()
})
