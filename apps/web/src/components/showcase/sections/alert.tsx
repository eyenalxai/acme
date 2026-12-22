import { Alert, AlertAction, AlertDescription, AlertTitle } from "@acme/ui/components/alert"
import { AutoSize } from "@acme/ui/components/auto-size"
import { Button } from "@acme/ui/components/button"
import { Swap } from "@acme/ui/components/swap"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const SavedNotice = () => {
  const [visible, setVisible] = useState(true)

  return (
    <AutoSize className="w-full max-w-xl">
      <Swap swapKey={visible ? "notice" : "restore"} block>
        {visible ? (
          <Alert className="w-full">
            <InfoIcon />
            <AlertTitle>Changes saved</AlertTitle>
            <AlertDescription>Your note is synced with the server.</AlertDescription>
            <AlertAction>
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label="Dismiss saved notice"
                onClick={() => {
                  setVisible(false)
                }}
              >
                <XIcon />
              </Button>
            </AlertAction>
          </Alert>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setVisible(true)
            }}
          >
            Restore saved notice
          </Button>
        )}
      </Swap>
    </AutoSize>
  )
}

const ConnectionNotice = () => {
  const [restored, setRestored] = useState(false)

  return (
    <AutoSize className="w-full max-w-xl">
      <Swap swapKey={restored ? "restored" : "failed"} block>
        {restored ? (
          <Alert className="w-full">
            <CircleCheckIcon />
            <AlertTitle>Connection restored</AlertTitle>
            <AlertDescription>Your session is active again and notes can sync.</AlertDescription>
            <AlertAction>
              <Button
                variant="ghost"
                size="xs"
                onClick={() => {
                  setRestored(false)
                }}
              >
                Simulate failure
              </Button>
            </AlertAction>
          </Alert>
        ) : (
          <Alert variant="destructive" className="w-full">
            <TriangleAlertIcon />
            <AlertTitle>Sign-in failed</AlertTitle>
            <AlertDescription>
              The request could not reach the server. Check your connection and try again.
            </AlertDescription>
            <AlertAction>
              <Button
                variant="ghost"
                size="xs"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => {
                  setRestored(true)
                }}
              >
                Retry
              </Button>
            </AlertAction>
          </Alert>
        )}
      </Swap>
    </AutoSize>
  )
}

const AlertSection = () => (
  <ShowcaseSection
    id="alert"
    title="Alert"
    module="components/alert.tsx"
    description="Inline messages for feedback that should stay in the page, with an optional action and a destructive tone."
  >
    <Demo label="Default">
      <SavedNotice />
    </Demo>
    <Demo label="Destructive">
      <ConnectionNotice />
    </Demo>
  </ShowcaseSection>
)

export { AlertSection }
