import { AutoSize } from "@acme/ui/components/auto-size"
import { Badge } from "@acme/ui/components/badge"
import { Button } from "@acme/ui/components/button"
import { Collapsible, CollapsiblePanel } from "@acme/ui/components/collapsible"
import { Swap } from "@acme/ui/components/swap"
import { Switch } from "@acme/ui/components/switch"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@acme/ui/components/tabs"
import { CheckIcon, CircleDotIcon } from "lucide-react"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

type Activity = {
  id: string
  text: string
  time: string
  unread: boolean
}

const initialActivity: Activity[] = [
  { id: "1", text: "Ada shared the quarterly roadmap", time: "2m ago", unread: true },
  { id: "2", text: "Grace commented on Launch checklist", time: "1h ago", unread: true },
  { id: "3", text: "Katherine archived the old sprint notes", time: "Yesterday", unread: false },
]

const TabsSection = () => {
  const [activity, setActivity] = useState(initialActivity)
  const [emailOnChange, setEmailOnChange] = useState(true)
  const [mentionsOnly, setMentionsOnly] = useState(false)
  const [saved, setSaved] = useState(false)
  const unreadCount = activity.filter((entry) => entry.unread).length

  const markAllRead = () => {
    setActivity((current) =>
      current.map((entry) => {
        return { ...entry, unread: false }
      }),
    )
  }

  return (
    <ShowcaseSection
      id="tabs"
      title="Tabs"
      module="components/tabs.tsx"
      description="Related views in one space, with arrow-key navigation and panels that keep their state."
    >
      <Demo label="Project workspace" className="items-start">
        <Tabs defaultValue="overview" className="w-full max-w-xl">
          <TabsList aria-label="Project workspace">
            <TabsTab value="overview">Overview</TabsTab>
            <TabsTab value="activity">
              <span className="inline-flex items-center">
                Activity
                <Collapsible open={unreadCount > 0} orientation="horizontal">
                  <CollapsiblePanel>
                    <Badge size="sm" variant="secondary" className="ml-0.5">
                      {unreadCount}
                    </Badge>
                  </CollapsiblePanel>
                </Collapsible>
              </span>
            </TabsTab>
            <TabsTab value="settings">Settings</TabsTab>
          </TabsList>
          <TabsPanel value="overview">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-card p-3 ring-1 ring-foreground/10">
                <p className="text-xs leading-normal text-muted-foreground">Open notes</p>
                <p className="mt-1 text-xl leading-tight font-semibold tabular-nums">12</p>
              </div>
              <div className="rounded-lg bg-card p-3 ring-1 ring-foreground/10">
                <p className="text-xs leading-normal text-muted-foreground">Decisions</p>
                <p className="mt-1 text-xl leading-tight font-semibold tabular-nums">4</p>
              </div>
              <div className="rounded-lg bg-card p-3 ring-1 ring-foreground/10">
                <p className="text-xs leading-normal text-muted-foreground">Last updated</p>
                <p className="mt-1 text-xl leading-tight font-semibold">Today</p>
              </div>
            </div>
          </TabsPanel>
          <TabsPanel value="activity">
            <div className="flex flex-col gap-3 rounded-lg bg-card p-4 ring-1 ring-foreground/10">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm leading-snug font-medium">Recent activity</p>
                <Button
                  variant="outline"
                  size="xs"
                  disabled={unreadCount === 0}
                  onClick={markAllRead}
                >
                  <CheckIcon data-icon="inline-start" aria-hidden="true" />
                  Mark all read
                </Button>
              </div>
              <ul className="flex flex-col gap-2.5">
                {activity.map((entry) => (
                  <li key={entry.id} className="flex items-start gap-2.5 text-sm">
                    <CircleDotIcon
                      className={
                        entry.unread
                          ? "mt-0.5 size-3.5 shrink-0 text-info transition-colors duration-200"
                          : "mt-0.5 size-3.5 shrink-0 text-muted-foreground/50 transition-colors duration-200"
                      }
                      aria-hidden="true"
                    />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span
                        className={
                          entry.unread
                            ? "leading-snug transition-colors duration-200"
                            : "leading-snug text-muted-foreground transition-colors duration-200"
                        }
                      >
                        {entry.text}
                      </span>
                      <span className="text-xs leading-normal text-muted-foreground">
                        {entry.time}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </TabsPanel>
          <TabsPanel value="settings">
            <form
              className="flex flex-col gap-4 rounded-lg bg-card p-4 ring-1 ring-foreground/10"
              onSubmit={(event) => {
                event.preventDefault()
                setSaved(true)
              }}
            >
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="flex flex-col gap-0.5">
                  <label htmlFor="showcase-tabs-email" className="font-medium">
                    Email me on changes
                  </label>
                  <span className="text-sm leading-normal text-muted-foreground">
                    Send a message when a followed note changes.
                  </span>
                </span>
                <Switch
                  id="showcase-tabs-email"
                  checked={emailOnChange}
                  onCheckedChange={(checked) => {
                    setEmailOnChange(checked)
                    setSaved(false)
                  }}
                />
              </div>
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="flex flex-col gap-0.5">
                  <label htmlFor="showcase-tabs-mentions" className="font-medium">
                    Mentions only
                  </label>
                  <span className="text-sm leading-normal text-muted-foreground">
                    Skip updates that do not mention you.
                  </span>
                </span>
                <Switch
                  id="showcase-tabs-mentions"
                  checked={mentionsOnly}
                  onCheckedChange={(checked) => {
                    setMentionsOnly(checked)
                    setSaved(false)
                  }}
                />
              </div>
              <div className="flex items-center gap-3">
                <Button type="submit" size="sm">
                  Save preferences
                </Button>
                <output className="text-sm leading-normal text-muted-foreground" aria-live="polite">
                  <AutoSize
                    animateWidth
                    animateHeight={false}
                    className="inline-flex items-center"
                    innerClassName="inline-flex items-center"
                  >
                    <Swap swapKey={saved ? "saved" : "draft"}>
                      {saved
                        ? `Saved: ${emailOnChange ? "email on" : "email off"}, ${mentionsOnly ? "mentions only" : "all updates"}`
                        : "Changes not saved yet"}
                    </Swap>
                  </AutoSize>
                </output>
              </div>
            </form>
          </TabsPanel>
        </Tabs>
      </Demo>
    </ShowcaseSection>
  )
}

export { TabsSection }
