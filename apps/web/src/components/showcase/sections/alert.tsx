import { Alert, AlertAction, AlertDescription, AlertTitle } from "@acme/ui/components/alert"
import { Button } from "@acme/ui/components/button"
import { InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const SavedNotice = () => {
  const [visible, setVisible] = useState(true)

  if (!visible) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          setVisible(true)
        }}
      >
        Restore saved notice
      </Button>
    )
  }

  return (
    <Alert className="max-w-xl">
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
      <Alert variant="destructive" className="max-w-xl">
        <TriangleAlertIcon />
        <AlertTitle>Sign-in failed</AlertTitle>
        <AlertDescription>
          The request could not reach the server. Check your connection and try again.
        </AlertDescription>
      </Alert>
    </Demo>
  </ShowcaseSection>
)

export { AlertSection }
