import { AutoSize } from "@acme/ui/components/auto-size"
import { Button } from "@acme/ui/components/button"
import { Spinner } from "@acme/ui/components/spinner"
import { Swap } from "@acme/ui/components/swap"
import { useEffect, useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const syncDelayMs = 1100

type SyncStatus = "idle" | "syncing" | "synced"

const SyncDemo = () => {
  const [status, setStatus] = useState<SyncStatus>("idle")

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (status === "syncing") {
        setStatus("synced")
      }
    }, syncDelayMs)

    return () => {
      clearTimeout(timeout)
    }
  }, [status])

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        variant="outline"
        disabled={status === "syncing"}
        onClick={() => {
          setStatus("syncing")
        }}
      >
        Run sync
      </Button>
      <output aria-live="polite" className="text-sm leading-normal text-muted-foreground">
        <AutoSize
          animateWidth
          animateHeight={false}
          className="inline-flex items-center"
          innerClassName="inline-flex items-center"
        >
          <Swap swapKey={status} contentClassName="gap-2">
            {status === "syncing" ? (
              <>
                <Spinner aria-hidden="true" />
                Syncing notes…
              </>
            ) : status === "synced" ? (
              "Last synced just now"
            ) : (
              "Not synced yet"
            )}
          </Swap>
        </AutoSize>
      </output>
    </div>
  )
}

const SpinnerSection = () => (
  <ShowcaseSection
    id="spinner"
    title="Spinner"
    module="components/spinner.tsx"
    description="An activity indicator for a wait that is already under way."
  >
    <Demo label="Sizes">
      <Spinner aria-label="Loading small example" />
      <Spinner className="size-5" aria-label="Loading medium example" />
      <Spinner className="size-6" aria-label="Loading large example" />
    </Demo>
    <Demo label="In context">
      <Button disabled>
        <Spinner aria-hidden="true" />
        Saving changes
      </Button>
      <Button variant="outline" disabled>
        <Spinner aria-hidden="true" />
        Loading notes
      </Button>
    </Demo>
    <Demo label="Sync status">
      <SyncDemo />
    </Demo>
  </ShowcaseSection>
)

export { SpinnerSection }
