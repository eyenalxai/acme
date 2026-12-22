import { AnimatedNumber } from "@acme/ui/components/animated-number"
import { AutoSize } from "@acme/ui/components/auto-size"
import { Button } from "@acme/ui/components/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@acme/ui/components/card"
import { Checkbox } from "@acme/ui/components/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@acme/ui/components/dropdown-menu"
import { Progress, ProgressIndicator, ProgressTrack } from "@acme/ui/components/progress"
import { Swap } from "@acme/ui/components/swap"
import {
  ArchiveIcon,
  ArchiveRestoreIcon,
  CheckCheckIcon,
  CheckIcon,
  CopyIcon,
  MoreHorizontalIcon,
  RotateCcwIcon,
} from "lucide-react"
import { useState } from "react"

import { copyText } from "@/components/showcase/clipboard"

type PlanningTask = {
  id: string
  label: string
  done: boolean
}

const initialTasks: PlanningTask[] = [
  { id: "agenda", label: "Draft the agenda", done: true },
  { id: "decisions", label: "Gather open decisions", done: false },
  { id: "notes", label: "Share notes before Monday", done: false },
]

const WeeklyPlanningCard = () => {
  const [tasks, setTasks] = useState(initialTasks)
  const [showBoard, setShowBoard] = useState(false)
  const [archived, setArchived] = useState(false)
  const [shared, setShared] = useState(false)
  const [shareFailed, setShareFailed] = useState(false)
  const completed = tasks.filter((task) => task.done).length
  const percent = tasks.length === 0 ? 0 : (completed / tasks.length) * 100

  const toggleTask = (id: string, done: boolean) => {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done } : task)))
  }

  const share = async () => {
    const copied = await copyText("https://acme.localhost/boards/weekly-planning")
    setShared(copied)
    setShareFailed(!copied)
  }

  const handleMenuAction = (value: string) => {
    if (value === "mark-all-done") {
      setTasks((current) =>
        current.map((task) => {
          return { ...task, done: true }
        }),
      )
    } else if (value === "reset-tasks") {
      setTasks(initialTasks)
      setShared(false)
      setShareFailed(false)
    } else if (value === "archive-board") {
      setArchived(true)
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <h3>Weekly planning</h3>
        </CardTitle>
        <CardDescription>
          <Swap swapKey={archived} block>
            {archived ? "Archived until you restore it." : "Keep the team aligned before Monday."}
          </Swap>
        </CardDescription>
        <CardAction>
          <DropdownMenu onAction={handleMenuAction}>
            <DropdownMenuTrigger
              render={<Button variant="ghost" size="icon-sm" aria-label="Planning options" />}
            >
              <MoreHorizontalIcon aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-52">
              <DropdownMenuItem value="mark-all-done" disabled={archived}>
                <CheckCheckIcon aria-hidden="true" />
                Mark all done
              </DropdownMenuItem>
              <DropdownMenuItem value="reset-tasks" disabled={archived}>
                <RotateCcwIcon aria-hidden="true" />
                Reset tasks
              </DropdownMenuItem>
              <DropdownMenuItem value="archive-board" destructive disabled={archived}>
                <ArchiveIcon aria-hidden="true" />
                Archive board
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col">
        <Swap swapKey={archived ? "archived" : "active"} block>
          {archived ? (
            <div className="flex items-center justify-between gap-3 rounded-lg bg-muted/50 px-3 py-2 text-sm">
              <span className="text-muted-foreground">This board is archived.</span>
              <Button
                variant="outline"
                size="xs"
                onClick={() => {
                  setArchived(false)
                }}
              >
                <ArchiveRestoreIcon data-icon="inline-start" aria-hidden="true" />
                Restore
              </Button>
            </div>
          ) : (
            <div className="flex flex-col">
              <div className="flex flex-col gap-3">
                <p className="text-sm leading-normal">
                  Draft the agenda, gather open decisions and share notes before the meeting.
                </p>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-3 text-xs leading-normal text-muted-foreground">
                    <span>Board progress</span>
                    <span className="tabular-nums">
                      <AnimatedNumber
                        value={completed}
                        format={(value) => `${Math.round(value)} of ${tasks.length} done`}
                      />
                    </span>
                  </div>
                  <Progress value={percent} aria-label="Weekly planning progress" className="gap-0">
                    <ProgressTrack className="h-1.5">
                      <ProgressIndicator />
                    </ProgressTrack>
                  </Progress>
                </div>
              </div>
              <Swap swapKey={showBoard ? "board" : "closed"} block>
                {showBoard ? (
                  <div className="pt-3">
                    <div className="flex flex-col gap-2.5 rounded-lg bg-muted/40 p-3">
                      {tasks.map((task) => (
                        <div key={task.id} className="flex items-center gap-2.5 text-sm">
                          <Checkbox
                            id={`showcase-planning-${task.id}`}
                            checked={task.done}
                            onCheckedChange={(checked) => {
                              toggleTask(task.id, checked === true)
                            }}
                          />
                          <label
                            htmlFor={`showcase-planning-${task.id}`}
                            className={
                              task.done
                                ? "text-muted-foreground line-through transition-colors duration-200"
                                : "transition-colors duration-200"
                            }
                          >
                            {task.label}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </Swap>
            </div>
          )}
        </Swap>
        <Swap swapKey={shareFailed ? "failed" : "none"} block>
          {shareFailed ? (
            <output className="block pt-3 text-xs leading-normal text-destructive">
              Clipboard access failed. The board link is
              https://acme.localhost/boards/weekly-planning
            </output>
          ) : null}
        </Swap>
      </CardContent>
      <CardFooter className="gap-2">
        <Button
          size="sm"
          variant={showBoard ? "secondary" : "default"}
          disabled={archived}
          onClick={() => {
            setShowBoard((current) => !current)
          }}
        >
          <AutoSize
            animateWidth
            animateHeight={false}
            className="inline-flex shrink-0 items-center"
            innerClassName="inline-flex items-center"
          >
            <Swap swapKey={showBoard ? "close" : "open"}>
              {showBoard ? "Close board" : "Open board"}
            </Swap>
          </AutoSize>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          disabled={archived}
          onClick={() => {
            void share()
          }}
        >
          <AutoSize
            animateWidth
            animateHeight={false}
            className="inline-flex shrink-0 items-center"
            innerClassName="inline-flex items-center"
          >
            <Swap swapKey={shared ? "copied" : "share"} contentClassName="gap-1">
              {shared ? (
                <>
                  <CheckIcon data-icon="inline-start" aria-hidden="true" />
                  Link copied
                </>
              ) : (
                <>
                  <CopyIcon data-icon="inline-start" aria-hidden="true" />
                  Share board
                </>
              )}
            </Swap>
          </AutoSize>
        </Button>
      </CardFooter>
    </Card>
  )
}

export { WeeklyPlanningCard }
