import { Button } from "@acme/ui/components/button"
import { Swap } from "@acme/ui/components/swap"
import { BellIcon, LoaderCircleIcon, SaveIcon, SettingsIcon, UserIcon } from "lucide-react"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const wait = async (ms: number): Promise<void> => {
  // oxlint-disable-next-line promise/avoid-new -- A delayed promise shows the ui-sdk pending state.
  await new Promise<void>((resolve) => {
    setTimeout(resolve, ms)
  })
}

const ButtonSection = () => {
  const [lastPressed, setLastPressed] = useState("Nothing pressed yet")

  const record = (label: string) => {
    setLastPressed(label)
  }

  return (
    <ShowcaseSection
      id="button"
      title="Button"
      module="components/button.tsx"
      description="Actions in six tones and five sizes, with pending, disabled and icon-swap states when a press needs them."
    >
      <Demo label="Variants">
        <Button
          onClick={() => {
            record("Primary action")
          }}
        >
          Primary action
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            record("Secondary action")
          }}
        >
          Secondary action
        </Button>
        <Button
          variant="destructive"
          onClick={() => {
            record("Destructive action")
          }}
        >
          Destructive action
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            record("Outline action")
          }}
        >
          Outline action
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            record("Ghost action")
          }}
        >
          Ghost action
        </Button>
        <Button
          variant="link"
          onClick={() => {
            record("Link action")
          }}
        >
          Link action
        </Button>
      </Demo>
      <Demo label="Sizes and icons">
        <Button
          size="xs"
          onClick={() => {
            record("Extra small")
          }}
        >
          Extra small
        </Button>
        <Button
          size="sm"
          onClick={() => {
            record("Small")
          }}
        >
          Small
        </Button>
        <Button
          size="default"
          onClick={() => {
            record("Medium")
          }}
        >
          Medium
        </Button>
        <Button
          size="lg"
          onClick={() => {
            record("Large")
          }}
        >
          Large
        </Button>
        <Button
          size="icon"
          aria-label="Open settings"
          onClick={() => {
            record("Open settings")
          }}
        >
          <SettingsIcon />
        </Button>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Open profile"
          onClick={() => {
            record("Open profile")
          }}
        >
          <UserIcon />
        </Button>
        <Button
          variant="secondary"
          size="icon-lg"
          aria-label="Open notifications"
          onClick={() => {
            record("Open notifications")
          }}
        >
          <BellIcon />
        </Button>
      </Demo>
      <Demo label="Disabled and pending">
        <Button disabled>Disabled action</Button>
        <Button
          variant="outline"
          pendingAnnouncement="Saving changes"
          onClick={async () => {
            await wait(1200)
            record("Save changes completed")
          }}
        >
          <span className="col-start-1 row-start-1 inline-grid size-4 shrink-0 place-items-center">
            <SaveIcon data-show="idle" className="col-start-1 row-start-1" aria-hidden="true" />
            <LoaderCircleIcon
              data-show="pending"
              data-slot="spinner"
              aria-hidden="true"
              className="col-start-1 row-start-1 animate-spin"
            />
          </span>
          Save changes
        </Button>
        <output className="text-sm leading-normal text-muted-foreground" aria-live="polite">
          Last pressed: <Swap swapKey={lastPressed}>{lastPressed}</Swap>
        </output>
      </Demo>
    </ShowcaseSection>
  )
}

export { ButtonSection }
