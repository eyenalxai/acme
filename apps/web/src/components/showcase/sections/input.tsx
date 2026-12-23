import type { SubmitEvent } from "react"

import { Alert, AlertDescription, AlertTitle } from "@acme/ui/components/alert"
import { Button } from "@acme/ui/components/button"
import { Collapsible, CollapsiblePanel } from "@acme/ui/components/collapsible"
import { Input } from "@acme/ui/components/input"
import { Swap } from "@acme/ui/components/swap"
import { CircleAlertIcon, CircleCheckIcon } from "lucide-react"
import { useState } from "react"

import { copyText } from "@/components/showcase/clipboard"
import { Demo, ShowcaseSection } from "@/components/showcase/section"

const accountId = "acct_2048"

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(value.trim())

const emailErrorMessage = (value: string) => {
  if (value.trim() === "") {
    return "Enter your email address."
  }
  return isValidEmail(value) ? null : "Enter a valid email address like ada@example.com."
}

const InputSection = () => {
  const [email, setEmail] = useState("")
  const [emailError, setEmailError] = useState<string | null>(null)
  const [savedEmail, setSavedEmail] = useState<string | null>(null)
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle")
  const [recoveryEmail, setRecoveryEmail] = useState("you.example")

  const recoveryIsValid = isValidEmail(recoveryEmail)

  const handleEmailChange = (value: string) => {
    setEmail(value)
    setSavedEmail(null)
    if (emailError !== null && isValidEmail(value)) {
      setEmailError(null)
    }
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const error = emailErrorMessage(email)
    if (error !== null) {
      setEmailError(error)
      setSavedEmail(null)
      return
    }
    setEmailError(null)
    setSavedEmail(email.trim())
  }

  const copyAccountId = async () => {
    const copied = await copyText(accountId)
    setCopyStatus(copied ? "copied" : "failed")
  }

  return (
    <ShowcaseSection
      id="input"
      title="Input"
      module="components/input.tsx"
      description="A profile email form with validation and saved feedback, plus disabled, read-only and recovery field states."
    >
      <Demo label="Profile form" className="items-start">
        <div className="flex w-full max-w-sm flex-col">
          <form
            className="flex flex-col gap-3"
            aria-label="Profile email"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col">
              <label htmlFor="showcase-email" className="mb-2 text-sm font-medium">
                Email address
              </label>
              <Input
                id="showcase-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                required
                aria-invalid={emailError !== null || undefined}
                aria-describedby={
                  emailError === null
                    ? "showcase-email-hint"
                    : "showcase-email-error showcase-email-hint"
                }
                onChange={(event) => {
                  handleEmailChange(event.target.value)
                }}
                onBlur={() => {
                  setEmailError(emailErrorMessage(email))
                }}
              />
              <Collapsible open={emailError !== null}>
                <CollapsiblePanel>
                  <p
                    id="showcase-email-error"
                    className="flex items-center gap-1.5 pt-2 text-xs leading-normal text-destructive"
                  >
                    <CircleAlertIcon className="size-3.5 shrink-0" aria-hidden="true" />
                    {emailError}
                  </p>
                </CollapsiblePanel>
              </Collapsible>
              <p
                id="showcase-email-hint"
                className="pt-2 text-xs leading-normal text-muted-foreground"
              >
                Used for sign-in and notifications.
              </p>
            </div>
            <div>
              <Button type="submit">Save email</Button>
            </div>
          </form>
          <Collapsible open={savedEmail !== null}>
            <CollapsiblePanel>
              <div className="pt-3">
                <Alert>
                  <CircleCheckIcon className="text-success" />
                  <AlertTitle>Email saved</AlertTitle>
                  <AlertDescription>
                    Sign-in and notifications will go to {savedEmail}.
                  </AlertDescription>
                </Alert>
              </div>
            </CollapsiblePanel>
          </Collapsible>
        </div>
      </Demo>
      <Demo label="Field states" className="items-start gap-6">
        <div className="flex w-full max-w-sm flex-col gap-2">
          <label htmlFor="showcase-slug" className="text-sm font-medium">
            Workspace slug
          </label>
          <Input
            id="showcase-slug"
            defaultValue="acme-starter"
            disabled
            aria-describedby="showcase-slug-hint"
          />
          <p id="showcase-slug-hint" className="text-xs leading-normal text-muted-foreground">
            Disabled workspaces keep their current slug.
          </p>
        </div>
        <div className="flex w-full max-w-sm flex-col gap-2">
          <label htmlFor="showcase-account" className="text-sm font-medium">
            Account ID
          </label>
          <div className="flex items-center gap-2">
            <Input
              id="showcase-account"
              defaultValue={accountId}
              readOnly
              aria-describedby="showcase-account-hint"
            />
            <Button type="button" variant="outline" size="sm" onClick={copyAccountId}>
              Copy
            </Button>
          </div>
          <div className="flex flex-col">
            <p id="showcase-account-hint" className="text-xs leading-normal text-muted-foreground">
              Read-only values can be focused and copied.
            </p>
            <Collapsible open={copyStatus !== "idle"}>
              <CollapsiblePanel>
                <output
                  className={
                    copyStatus === "failed"
                      ? "block pt-2 text-xs leading-normal text-destructive"
                      : "block pt-2 text-xs leading-normal text-muted-foreground"
                  }
                >
                  <Swap swapKey={copyStatus}>
                    {copyStatus === "failed"
                      ? "Copy failed"
                      : copyStatus === "copied"
                        ? "Copied"
                        : null}
                  </Swap>
                </output>
              </CollapsiblePanel>
            </Collapsible>
          </div>
        </div>
        <div className="flex w-full max-w-sm flex-col">
          <label htmlFor="showcase-recovery" className="mb-2 text-sm font-medium">
            Recovery email
          </label>
          <Input
            id="showcase-recovery"
            type="email"
            autoComplete="email"
            value={recoveryEmail}
            aria-invalid={!recoveryIsValid || undefined}
            aria-describedby={
              recoveryIsValid
                ? "showcase-recovery-hint"
                : "showcase-recovery-error showcase-recovery-hint"
            }
            onChange={(event) => {
              setRecoveryEmail(event.target.value)
            }}
          />
          <Collapsible open={!recoveryIsValid}>
            <CollapsiblePanel>
              <p
                id="showcase-recovery-error"
                className="flex items-center gap-1.5 pt-2 text-xs leading-normal text-destructive"
              >
                <CircleAlertIcon className="size-3.5 shrink-0" aria-hidden="true" />
                Enter a valid email address like ada@example.com.
              </p>
            </CollapsiblePanel>
          </Collapsible>
          <p
            id="showcase-recovery-hint"
            className="pt-2 text-xs leading-normal text-muted-foreground"
          >
            Used to recover access if you lose your password.
          </p>
        </div>
      </Demo>
    </ShowcaseSection>
  )
}

export { InputSection }
