import { Input } from "@acme/ui/components/input"
import { CircleAlertIcon } from "lucide-react"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const InputSection = () => {
  const [email, setEmail] = useState("")

  return (
    <ShowcaseSection
      id="input"
      title="Input"
      module="components/input.tsx"
      description="A single-line text field with states for disabled, read-only and invalid values."
    >
      <Demo label="States" className="items-start gap-6">
        <div className="flex w-full max-w-sm flex-col gap-2">
          <label htmlFor="showcase-email" className="text-sm font-medium">
            Email address
          </label>
          <Input
            id="showcase-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
            }}
          />
          <p className="text-xs text-muted-foreground">Used for sign-in and notifications.</p>
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <label htmlFor="showcase-slug" className="text-sm font-medium">
            Workspace slug
          </label>
          <Input id="showcase-slug" defaultValue="acme-starter" disabled />
          <p className="text-xs text-muted-foreground">Disabled rooms keep their current slug.</p>
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <label htmlFor="showcase-account" className="text-sm font-medium">
            Account ID
          </label>
          <Input id="showcase-account" defaultValue="acct_2048" readOnly />
          <p className="text-xs text-muted-foreground">
            Read-only values can be focused and copied.
          </p>
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <label htmlFor="showcase-recovery" className="text-sm font-medium">
            Recovery email
          </label>
          <Input
            id="showcase-recovery"
            type="email"
            defaultValue="you.example"
            aria-invalid
            aria-describedby="showcase-recovery-error"
          />
          <p
            id="showcase-recovery-error"
            className="flex items-center gap-1.5 text-xs text-destructive"
          >
            <CircleAlertIcon className="size-3.5 shrink-0" aria-hidden="true" />
            Enter an email address with an @ symbol.
          </p>
        </div>
      </Demo>
    </ShowcaseSection>
  )
}

export { InputSection }
