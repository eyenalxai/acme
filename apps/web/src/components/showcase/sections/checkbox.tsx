import { AnimatedNumber } from "@acme/ui/components/animated-number"
import { Checkbox } from "@acme/ui/components/checkbox"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

type Task = {
  id: string
  label: string
  done: boolean
}

const initialTasks: Task[] = [
  { id: "draft", label: "Draft release notes", done: true },
  { id: "review", label: "Review the open pull request", done: false },
  { id: "share", label: "Share the roadmap with the team", done: false },
]

const TaskChecklist = () => {
  const [tasks, setTasks] = useState(initialTasks)
  const completed = tasks.filter((task) => task.done).length
  const allDone = completed === tasks.length
  const someDone = completed > 0 && !allDone

  const toggleTask = (id: string, checked: boolean) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: checked } : task)),
    )
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3 rounded-xl bg-card p-4 text-card-foreground ring-1 ring-foreground/10">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm leading-snug font-medium">Release checklist</span>
        <output
          className="text-xs leading-normal text-muted-foreground tabular-nums"
          aria-live="polite"
        >
          <AnimatedNumber
            value={completed}
            format={(value) => `${Math.round(value)} of ${tasks.length} done`}
          />
        </output>
      </div>
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2.5 text-sm font-medium">
          <Checkbox
            id="showcase-select-all-tasks"
            checked={allDone ? true : someDone ? "indeterminate" : false}
            onCheckedChange={(checked) => {
              const nextDone = checked === true
              setTasks((current) =>
                current.map((task) => {
                  return { ...task, done: nextDone }
                }),
              )
            }}
          />
          <label htmlFor="showcase-select-all-tasks">Select all tasks</label>
        </div>
        <div className="ml-0.5 flex flex-col gap-2.5 border-l border-border pl-3.5">
          {tasks.map((task) => (
            <div key={task.id} className="flex items-center gap-2.5 text-sm">
              <Checkbox
                id={`showcase-task-${task.id}`}
                checked={task.done}
                onCheckedChange={(checked) => {
                  toggleTask(task.id, checked === true)
                }}
              />
              <label
                htmlFor={`showcase-task-${task.id}`}
                className={task.done ? "text-muted-foreground line-through" : undefined}
              >
                {task.label}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const CheckboxSection = () => (
  <ShowcaseSection
    id="checkbox"
    title="Checkbox"
    module="components/checkbox.tsx"
    description="A binary or partly checked choice that works with its label, Space, and a mixed parent state."
  >
    <Demo label="Task list" className="items-start">
      <TaskChecklist />
    </Demo>
    <Demo label="States">
      <div className="flex items-center gap-2.5 text-sm">
        <Checkbox id="showcase-checkbox-disabled" defaultChecked disabled />
        <label htmlFor="showcase-checkbox-disabled" className="text-muted-foreground">
          Locked by the workspace
        </label>
      </div>
      <div className="flex items-center gap-2.5 text-sm">
        <Checkbox id="showcase-checkbox-readonly" defaultChecked readOnly />
        <label htmlFor="showcase-checkbox-readonly">Always included</label>
      </div>
      <div className="flex items-center gap-2.5 text-sm">
        <Checkbox id="showcase-checkbox-optional" />
        <label htmlFor="showcase-checkbox-optional">Optional extra</label>
      </div>
    </Demo>
  </ShowcaseSection>
)

export { CheckboxSection }
