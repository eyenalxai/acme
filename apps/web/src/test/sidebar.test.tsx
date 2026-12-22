import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@acme/ui/components/sidebar"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "bun:test"

test("collapsed SidebarMenuButton opens its tooltip around the rendered link", async () => {
  const user = userEvent.setup()

  render(
    <SidebarProvider defaultOpen={false}>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            tooltip="Settings"
            render={<a href="/settings" aria-label="Settings" />}
          >
            Settings
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarProvider>,
  )

  const link = screen.getByRole("link", { name: "Settings" })
  expect(link.getAttribute("href")).toBe("/settings")

  await user.tab()
  expect(document.activeElement === link).toBe(true)

  const tooltip = await screen.findByRole("tooltip")
  expect(tooltip.textContent).toContain("Settings")
})
