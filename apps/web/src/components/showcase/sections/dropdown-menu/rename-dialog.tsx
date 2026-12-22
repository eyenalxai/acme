import type { SubmitEvent } from "react"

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
} from "@acme/ui/components/dialog"
import { Input } from "@acme/ui/components/input"

const RenameDialog = ({
  open,
  name,
  onNameChange,
  onOpenChange,
  onSubmit,
}: {
  open: boolean
  name: string
  onNameChange: (name: string) => void
  onOpenChange: (open: boolean) => void
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogBackdrop />
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Rename project</DialogTitle>
        <DialogDescription>
          The new name appears in the preview and in the project switcher.
        </DialogDescription>
      </DialogHeader>
      <form className="flex flex-col gap-4" onSubmit={onSubmit}>
        <div className="flex flex-col gap-2">
          <label htmlFor="showcase-project-name" className="text-sm font-medium">
            Project name
          </label>
          <Input
            id="showcase-project-name"
            value={name}
            onChange={(event) => {
              onNameChange(event.target.value)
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

export { RenameDialog }
