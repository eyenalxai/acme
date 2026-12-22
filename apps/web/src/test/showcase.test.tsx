import { act, render, screen } from "@testing-library/react"
import { createAgent } from "@ui-sdk/react/agent"
import { expect, test } from "bun:test"

import { ShowcasePage } from "@/components/showcase/page"

type Agent = ReturnType<typeof createAgent>

const actWithAgent = async (agent: Agent, steps: Parameters<Agent["act"]>[0]["steps"]) => {
  const results: Awaited<ReturnType<Agent["act"]>>[] = []
  await act(async () => {
    results.push(await agent.act({ steps }))
  })
  return results.at(0)
}

test("an agent can find and operate every control on the components page", async () => {
  render(<ShowcasePage />)
  const agent = createAgent()
  const entries = agent.snapshot()

  for (const entry of entries) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  }

  const labels = entries.map((entry) => entry.label)
  for (const label of [
    "Email address",
    "Project actions",
    "Open right sheet",
    "Show success toast",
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
  ])
  expect(menuResult?.ok, menuResult?.error?.message).toBe(true)
  expect(screen.getByText("Last action: Rename project")).toBeTruthy()
})
