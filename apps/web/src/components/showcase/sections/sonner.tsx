import { Button } from "@acme/ui/components/button"
import { toast } from "@acme/ui/components/sonner"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const SonnerSection = () => (
  <ShowcaseSection
    id="sonner"
    title="Sonner"
    module="components/sonner.tsx"
    description="Toasts for confirmations and errors, mounted once by the app root."
  >
    <Demo label="Trigger a toast">
      <Button
        variant="outline"
        onClick={() => {
          toast("Draft saved", { description: "Your changes are kept on this device." })
        }}
      >
        Show default toast
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          toast.info("Sync complete", {
            description: "All notes are up to date.",
          })
        }}
      >
        Show info toast
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          const id = toast.loading("Saving note", {
            description: "Waiting for the server.",
          })
          setTimeout(() => {
            toast.success("Note saved", {
              id,
              description: "The server confirmed the save.",
            })
          }, 1500)
        }}
      >
        Show loading toast
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          toast.success("Note published", {
            description: "Everyone in the workspace can read it.",
          })
        }}
      >
        Show success toast
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          toast.warning("Storage almost full", {
            description: "Delete old notes to make room.",
          })
        }}
      >
        Show warning toast
      </Button>
      <Button
        variant="outline"
        onClick={() => {
          toast.error("Note could not be saved", {
            description: "Check your connection and try again.",
          })
        }}
      >
        Show error toast
      </Button>
    </Demo>
  </ShowcaseSection>
)

export { SonnerSection }
