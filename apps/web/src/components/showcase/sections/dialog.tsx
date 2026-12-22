import type { SubmitEvent } from "react"

import { AutoSize } from "@acme/ui/components/auto-size"
import { Button } from "@acme/ui/components/button"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@acme/ui/components/dialog"
import { Input } from "@acme/ui/components/input"
import { Swap } from "@acme/ui/components/swap"
import { CheckIcon, CopyIcon, PencilIcon, Share2Icon } from "lucide-react"
import { useState } from "react"

import { copyText } from "@/components/showcase/clipboard"
import { Demo, ShowcaseSection } from "@/components/showcase/section"

const shareLink = "https://acme.localhost/notes/launch-checklist"

const ShareDialog = () => {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle")

  const copy = async () => {
    const copied = await copyText(shareLink)
    setCopyStatus(copied ? "copied" : "failed")
  }

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        <Share2Icon data-icon="inline-start" aria-hidden="true" />
        Share note
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share note</DialogTitle>
          <DialogDescription>
            Anyone with this link can view the note and leave comments.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2">
          <label htmlFor="showcase-share-link" className="text-sm font-medium">
            Share link
          </label>
          <div className="flex items-center gap-2">
            <Input id="showcase-share-link" readOnly value={shareLink} />
            <Button variant="outline" size="sm" onClick={() => void copy()}>
              <AutoSize
                animateWidth
                animateHeight={false}
                className="inline-flex shrink-0 items-center"
                innerClassName="inline-flex items-center"
              >
                <Swap
                  swapKey={copyStatus === "copied" ? "copied" : "copy"}
                  contentClassName="gap-1"
                >
                  {copyStatus === "copied" ? (
                    <>
                      <CheckIcon data-icon="inline-start" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <CopyIcon data-icon="inline-start" aria-hidden="true" />
                      Copy link
                    </>
                  )}
                </Swap>
              </AutoSize>
            </Button>
          </div>
          <AutoSize className="w-full" aria-live="polite">
            <Swap
              swapKey={copyStatus}
              block
              contentClassName="text-xs leading-normal text-muted-foreground"
            >
              {copyStatus === "copied"
                ? "Link copied to the clipboard."
                : copyStatus === "failed"
                  ? "Clipboard access failed. Select the link and copy it manually."
                  : "The link stays active until you revoke it."}
            </Swap>
          </AutoSize>
        </div>
        <DialogFooter>
          <DialogClose render={<Button />}>Done</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

const RenameDialog = ({
  workspaceName,
  onRename,
}: {
  workspaceName: string
  onRename: (name: string) => void
}) => {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState(workspaceName)

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = name.trim()
    if (next !== "") {
      onRename(next)
    }
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen)
        if (nextOpen) {
          setName(workspaceName)
        }
      }}
    >
      <DialogTrigger render={<Button variant="outline" />}>
        <PencilIcon data-icon="inline-start" aria-hidden="true" />
        Rename workspace
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename workspace</DialogTitle>
          <DialogDescription>
            The new name appears in the sidebar and on every invite link.
          </DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-4" onSubmit={submit}>
          <div className="flex flex-col gap-2">
            <label htmlFor="showcase-workspace-name" className="text-sm font-medium">
              Workspace name
            </label>
            <Input
              id="showcase-workspace-name"
              value={name}
              onChange={(event) => {
                setName(event.target.value)
              }}
            />
          </div>
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="ghost" />}>Cancel</DialogClose>
            <Button type="submit">Save name</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

const DialogSection = () => {
  const [workspaceName, setWorkspaceName] = useState("Acme Notes")

  return (
    <ShowcaseSection
      id="dialog"
      title="Dialog"
      module="components/dialog.tsx"
      description="A focused task above the page with a backdrop, focus trap and working form actions."
    >
      <Demo label="Share and rename" className="items-start">
        <div className="flex w-full max-w-xl flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <ShareDialog />
            <RenameDialog workspaceName={workspaceName} onRename={setWorkspaceName} />
          </div>
          <output
            className="rounded-lg bg-muted/50 px-3 py-2 text-sm leading-normal text-muted-foreground"
            aria-live="polite"
          >
            Workspace name:{" "}
            <Swap swapKey={workspaceName}>
              <span className="font-medium text-foreground">{workspaceName}</span>
            </Swap>
          </output>
        </div>
      </Demo>
    </ShowcaseSection>
  )
}

export { DialogSection }
