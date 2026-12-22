import { AnimatedNumber } from "@acme/ui/components/animated-number"
import { AutoHeight } from "@acme/ui/components/auto-height"
import { Swap } from "@acme/ui/components/swap"
import { Switch } from "@acme/ui/components/switch"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const SwitchSection = () => {
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [weeklyDigest, setWeeklyDigest] = useState(false)
  const [publicProfile, setPublicProfile] = useState(false)

  const enabledCount = [emailNotifications, weeklyDigest, publicProfile].filter(Boolean).length
  const enabledDetails = [
    emailNotifications ? "email mentions" : null,
    weeklyDigest ? "Monday digest" : null,
    publicProfile ? "public profile" : null,
  ].filter((part): part is string => part !== null)
  const suffix = enabledDetails.length === 0 ? "" : ` · ${enabledDetails.join(" · ")}`

  return (
    <ShowcaseSection
      id="switch"
      title="Switch"
      module="components/switch.tsx"
      description="A setting that takes effect immediately, with a live notification preview."
    >
      <Demo label="Notification settings" className="items-start">
        <div className="flex w-full max-w-xl flex-col gap-4">
          <div className="flex flex-col divide-y divide-border rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10">
            <div className="flex items-center justify-between gap-4 p-4">
              <span className="flex flex-col gap-0.5">
                <label
                  htmlFor="showcase-email-notifications"
                  className="text-sm leading-snug font-medium"
                >
                  Email notifications
                </label>
                <span className="text-sm leading-normal text-muted-foreground">
                  Get an email when someone mentions you.
                </span>
              </span>
              <Switch
                id="showcase-email-notifications"
                defaultChecked
                onCheckedChange={setEmailNotifications}
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-4">
              <span className="flex flex-col gap-0.5">
                <label
                  htmlFor="showcase-weekly-digest"
                  className="text-sm leading-snug font-medium"
                >
                  Weekly digest
                </label>
                <span className="text-sm leading-normal text-muted-foreground">
                  A Monday summary of open notes and decisions.
                </span>
              </span>
              <Switch
                id="showcase-weekly-digest"
                defaultChecked={false}
                onCheckedChange={setWeeklyDigest}
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-4">
              <span className="flex flex-col gap-0.5">
                <label
                  htmlFor="showcase-public-profile"
                  className="text-sm leading-snug font-medium"
                >
                  Public profile
                </label>
                <span className="text-sm leading-normal text-muted-foreground">
                  Let anyone with the workspace link see your notes.
                </span>
              </span>
              <Switch
                id="showcase-public-profile"
                defaultChecked={false}
                onCheckedChange={setPublicProfile}
              />
            </div>
          </div>
          <AutoHeight className="w-full">
            <output
              className="block rounded-lg bg-muted/50 px-3 py-2 text-sm leading-normal text-muted-foreground"
              aria-live="polite"
            >
              <AnimatedNumber
                value={enabledCount}
                format={(value) => `${Math.round(value)} of 3 settings on`}
              />
              <Swap swapKey={suffix}>{suffix}</Swap>
            </output>
          </AutoHeight>
        </div>
      </Demo>
      <Demo label="Disabled and read-only">
        <div className="flex items-center gap-2.5 text-sm">
          <Switch id="showcase-switch-disabled" defaultChecked disabled />
          <label htmlFor="showcase-switch-disabled" className="text-muted-foreground">
            Managed by the workspace
          </label>
        </div>
        <div className="flex items-center gap-2.5 text-sm">
          <Switch id="showcase-switch-readonly" defaultChecked readOnly />
          <label htmlFor="showcase-switch-readonly">Always on</label>
        </div>
        <div className="flex items-center gap-2.5 text-sm">
          <Switch id="showcase-switch-available" />
          <label htmlFor="showcase-switch-available">Available</label>
        </div>
      </Demo>
    </ShowcaseSection>
  )
}

export { SwitchSection }
