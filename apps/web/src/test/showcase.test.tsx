import { act, render, screen } from "@testing-library/react"
import { createAgent } from "@ui-sdk/react/agent"
import { expect, test } from "bun:test"

import type { ShowcaseComponentId } from "@/components/showcase/catalog"

import { findShowcaseComponent, showcaseComponents } from "@/components/showcase/catalog"

type Agent = ReturnType<typeof createAgent>

const actWithAgent = async (agent: Agent, steps: Parameters<Agent["act"]>[0]["steps"]) => {
  const results: Awaited<ReturnType<Agent["act"]>>[] = []
  await act(async () => {
    results.push(await agent.act({ steps }))
  })
  return results.at(0)
}

const renderSections = (...ids: ShowcaseComponentId[]) => {
  render(
    <>
      {ids.map((id) => {
        const component = findShowcaseComponent(id)
        if (!component) {
          throw new Error(`Unknown showcase component: ${id}`)
        }
        return <component.Section key={id} />
      })}
    </>,
  )
  const agent = createAgent()
  const labels = agent
    .snapshot()
    .filter((entry) => entry.component !== "more" && entry.component !== "closed")
    .map((entry) => entry.label)
  return { agent, labels }
}

for (const { id, label, Section } of showcaseComponents) {
  test(`${label} exposes an accessible name for every control`, async () => {
    render(<Section />)
    const agent = createAgent()
    const snapshotEntries = agent.snapshot()

    expect(
      snapshotEntries.some((entry) => entry.component === "more"),
      `${label} has more than 100 controls and the snapshot is truncated`,
    ).toBe(false)

    const queryEntries = await act(async () => await agent.query({ closed: true }))
    if ("error" in queryEntries) {
      throw new TypeError(`Query failed for ${label}: ${queryEntries.error}`)
    }
    expect(
      queryEntries.some((entry) => entry.component === "more"),
      `${label} has more than 100 controls and the closed-panel query is truncated`,
    ).toBe(false)

    for (const entry of [...snapshotEntries, ...queryEntries]) {
      if (entry.component === "closed" || entry.component === "more") {
        continue
      }
      expect(entry.label, `${entry.component} ${entry.ref} in ${id} has no name`).toBeTruthy()
    }
  })
}

test("an agent can find and operate the core component controls", async () => {
  const { agent, labels } = renderSections("input", "toast", "sheet", "dropdown-menu", "card")

  for (const label of [
    "Email address",
    "Project actions",
    "Open right sheet",
    "Show success toast",
    "Manage storage",
  ]) {
    expect(labels, `${label} is missing from the snapshot`).toContain(label)
  }

  const inputResult = await actWithAgent(agent, [
    { ref: "Email address", action: "setValue", args: ["ada@example.com"] },
    { ref: "Show success toast", action: "press" },
    { ref: "Open right sheet", action: "press" },
  ])
  expect(inputResult?.ok, inputResult?.error?.message).toBe(true)
  expect(screen.getByLabelText<HTMLInputElement>("Email address").value).toBe("ada@example.com")
  expect(await screen.findByRole("dialog", { name: "Sheet from right" })).toBeTruthy()

  const closeResult = await actWithAgent(agent, [
    { ref: "Sheet from right", action: "press", args: ["Done"] },
  ])
  expect(closeResult?.ok, closeResult?.error?.message).toBe(true)
  expect(screen.queryByRole("dialog", { name: "Sheet from right" })).toBeNull()

  const menuResult = await actWithAgent(agent, [
    { ref: "Project actions", action: "press" },
    { ref: "Rename project", action: "press" },
    { ref: "Project name", action: "setValue", args: ["Atlas"] },
    { ref: "Save name", action: "press" },
  ])
  expect(menuResult?.ok, menuResult?.error?.message).toBe(true)
  expect(screen.getByRole("button", { name: "Atlas" })).toBeTruthy()

  const storageResult = await actWithAgent(agent, [
    { ref: "Manage storage", action: "press" },
    { ref: "Delete Design archive.zip", action: "press" },
    { ref: "Done", action: "press" },
  ])
  expect(storageResult?.ok, storageResult?.error?.message).toBe(true)
  expect(screen.getAllByText(/1\.2 GB of 5 GB/u).length).toBeGreaterThan(0)
})

test("the expanded component demos change local state", async () => {
  const { agent } = renderSections(
    "checkbox",
    "tabs",
    "select",
    "badge",
    "switch",
    "slider",
    "textarea",
    "progress",
    "dialog",
  )

  act(() => {
    screen.getByRole("checkbox", { name: "Review the open pull request" }).click()
  })
  expect(screen.getByText("2 of 3 done")).toBeTruthy()

  act(() => {
    screen.getByRole("tab", { name: /Activity/u }).click()
  })
  const markAllRead = screen.getByRole<HTMLButtonElement>("button", { name: "Mark all read" })
  act(() => {
    markAllRead.click()
  })
  expect(markAllRead.disabled).toBe(true)

  act(() => {
    screen.getByRole("combobox", { name: "Role" }).click()
  })
  act(() => {
    screen.getByRole("option", { name: "Owner" }).click()
  })
  expect(
    screen.getByText("Owners can change billing, delete the workspace and manage everyone."),
  ).toBeTruthy()

  const newSectionsResult = await actWithAgent(agent, [
    { ref: "New tag", action: "setValue", args: ["Backend"] },
    { ref: "Add tag", action: "press" },
    { ref: "Weekly digest", action: "setChecked", args: [true] },
    { ref: "Output volume", action: "setValue", args: [85] },
    { ref: "Release note", action: "setValue", args: ["Shipped it."] },
    { ref: "Save release note", action: "press" },
    { ref: "Invite teammate", action: "press" },
    { ref: "Start upload", action: "press" },
    { ref: "Reset upload", action: "press" },
  ])
  expect(newSectionsResult?.ok, newSectionsResult?.error?.message).toBe(true)
  expect(screen.getByText("Backend")).toBeTruthy()
  expect(screen.getByText(/2 of 3 settings on/u)).toBeTruthy()
  expect(screen.getByText("2 members in the workspace")).toBeTruthy()
  expect(screen.getByText("85%")).toBeTruthy()
  expect(screen.getByText("Saved · 11 characters")).toBeTruthy()
  expect(screen.getByText("Ready to upload")).toBeTruthy()

  const workspaceResult = await actWithAgent(agent, [
    { ref: "Rename workspace", action: "press" },
    { ref: "Workspace name", action: "setValue", args: ["Northwind"] },
    { ref: "Save name", action: "press" },
  ])
  expect(workspaceResult?.ok, workspaceResult?.error?.message).toBe(true)
  expect(screen.getByText(/Workspace name:/u).textContent).toContain("Northwind")
})
