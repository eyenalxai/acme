import { AnimatedList } from "@acme/ui/components/animated-list"
import { AnimatedNumber } from "@acme/ui/components/animated-number"
import { Button } from "@acme/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@acme/ui/components/card"
import { Collapsible, CollapsiblePanel } from "@acme/ui/components/collapsible"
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
import { Progress, ProgressIndicator, ProgressTrack } from "@acme/ui/components/progress"
import { PlusIcon, Trash2Icon } from "lucide-react"
import { useRef, useState } from "react"

type StorageFile = {
  id: string
  name: string
  size: number
}

const initialFiles: StorageFile[] = [
  { id: "design", name: "Design archive.zip", size: 1.2 },
  { id: "meeting", name: "Meeting notes.md", size: 0.4 },
  { id: "screenshots", name: "Screenshots", size: 0.8 },
]

const storageLimit = 5
const sampleFileSize = 0.5

const StorageCard = () => {
  const [files, setFiles] = useState(initialFiles)
  const [open, setOpen] = useState(false)
  const nextId = useRef(initialFiles.length + 1)
  const used = files.reduce((total, file) => total + file.size, 0)
  const percent = (used / storageLimit) * 100

  const removeFile = (id: string) => {
    setFiles((current) => current.filter((file) => file.id !== id))
  }

  const addFile = () => {
    const id = nextId.current
    nextId.current += 1
    setFiles((current) => [
      ...current,
      { id: `sample-${id}`, name: `Sample export ${id}.zip`, size: sampleFileSize },
    ])
  }

  return (
    <Card size="sm" className="w-full">
      <CardHeader>
        <CardTitle>
          <h3>Storage</h3>
        </CardTitle>
        <CardDescription>
          <AnimatedNumber
            value={used}
            format={(value) => `${value.toFixed(1)} GB of ${storageLimit} GB used`}
          />
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <Progress value={percent} aria-label="Storage used" className="gap-0">
          <ProgressTrack className="h-1.5">
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
        <p className="text-muted-foreground">
          Notes and attachments count toward the workspace limit.
        </p>
      </CardContent>
      <CardFooter>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setOpen(true)
          }}
        >
          Manage storage
        </Button>
      </CardFooter>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogBackdrop />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Manage storage</DialogTitle>
            <DialogDescription>
              Delete files to free space.{" "}
              <AnimatedNumber
                value={used}
                format={(value) => `${value.toFixed(1)} GB of ${storageLimit} GB is in use.`}
              />
            </DialogDescription>
          </DialogHeader>
          <div>
            <AnimatedList
              items={files}
              getKey={(file) => file.id}
              className="flex flex-col divide-y divide-border rounded-lg inset-ring-1 inset-ring-foreground/10"
            >
              {(file) => (
                <div className="flex items-center gap-3 p-3">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm leading-snug font-medium">
                      {file.name}
                    </span>
                    <span className="block text-xs leading-normal text-muted-foreground tabular-nums">
                      {file.size.toFixed(1)} GB
                    </span>
                  </span>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Delete ${file.name}`}
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => {
                      removeFile(file.id)
                    }}
                  >
                    <Trash2Icon aria-hidden="true" />
                  </Button>
                </div>
              )}
            </AnimatedList>
            <Collapsible open={files.length === 0}>
              <CollapsiblePanel>
                <p className="rounded-lg bg-muted/50 px-3 py-2 text-sm leading-normal text-muted-foreground">
                  Storage is empty. Add a sample file to try the flow again.
                </p>
              </CollapsiblePanel>
            </Collapsible>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={used + sampleFileSize > storageLimit}
              onClick={addFile}
            >
              <PlusIcon data-icon="inline-start" aria-hidden="true" />
              Add sample file
            </Button>
            <DialogClose render={<Button type="button" />}>Done</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}

export { StorageCard }
