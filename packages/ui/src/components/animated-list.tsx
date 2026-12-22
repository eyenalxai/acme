import * as React from "react"

import { cn } from "#lib/utils"

type AnimatedListEntry<T> = {
  key: string | number
  item: T
  phase: "entering" | "exiting" | "present"
}

type AnimatedListProps<T> = {
  items: readonly T[]
  getKey: (item: T) => string | number
  children: (item: T, state: { exiting: boolean }) => React.ReactNode
  className?: string
  itemClassName?: string
  duration?: number
  orientation?: "vertical" | "horizontal"
}

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect

function AnimatedListItem({
  phase,
  className,
  duration,
  orientation,
  children,
}: {
  phase: AnimatedListEntry<unknown>["phase"]
  className?: string
  duration: number
  orientation: "vertical" | "horizontal"
  children: React.ReactNode
}) {
  const [entered, setEntered] = React.useState(phase !== "entering")
  const itemRef = React.useRef<HTMLLIElement>(null)

  useIsomorphicLayoutEffect(() => {
    if (phase !== "entering") {
      setEntered(true)
      return
    }
    itemRef.current?.getBoundingClientRect()
    setEntered(true)
  }, [phase])

  const open = phase !== "exiting" && (phase !== "entering" || entered)

  return (
    <li
      ref={itemRef}
      data-slot="animated-list-item"
      data-state={phase === "exiting" ? "exiting" : open ? "open" : "entering"}
      aria-hidden={phase === "exiting" ? true : undefined}
      inert={phase === "exiting"}
      className={cn(
        "grid opacity-0 transition-[grid-template-rows,grid-template-columns,opacity] ease-out data-[state=open]:opacity-100 data-[state=exiting]:pointer-events-none motion-reduce:transition-none",
        orientation === "horizontal"
          ? "grid-cols-[0fr] data-[state=open]:grid-cols-[1fr]"
          : "grid-rows-[0fr] data-[state=open]:grid-rows-[1fr]",
        className,
      )}
      style={{ transitionDuration: `${duration}ms` }}
    >
      <div className="min-h-0 min-w-0 overflow-hidden">{children}</div>
    </li>
  )
}

function AnimatedList<T>({
  items,
  getKey,
  children,
  className,
  itemClassName,
  duration = 200,
  orientation = "vertical",
}: AnimatedListProps<T>) {
  const [entries, setEntries] = React.useState<AnimatedListEntry<T>[]>(() =>
    items.map((item) => ({ key: getKey(item), item, phase: "present" })),
  )
  const previousKeys = React.useRef<Array<string | number> | null>(null)
  const timerRef = React.useRef<number | null>(null)

  useIsomorphicLayoutEffect(() => {
    const nextKeys = items.map(getKey)
    const nextItems = new Map(items.map((item) => [getKey(item), item]))
    if (
      previousKeys.current !== null &&
      previousKeys.current.length === nextKeys.length &&
      previousKeys.current.every((key, index) => key === nextKeys[index])
    ) {
      previousKeys.current = nextKeys
      setEntries((current) => {
        let changed = false
        const next = current.map((entry) => {
          const item = nextItems.get(entry.key)
          if (item !== undefined && item !== entry.item) {
            changed = true
            return { ...entry, item }
          }
          return entry
        })
        return changed ? next : current
      })
      return
    }
    previousKeys.current = nextKeys
    setEntries((current) => {
      const seen = new Set<string | number>()
      const next: AnimatedListEntry<T>[] = []
      for (const entry of current) {
        const item = nextItems.get(entry.key)
        if (item !== undefined) {
          seen.add(entry.key)
          next.push({
            key: entry.key,
            item,
            phase: entry.phase === "exiting" ? "present" : entry.phase,
          })
        } else {
          next.push({ ...entry, phase: "exiting" })
        }
      }
      for (const item of items) {
        const key = getKey(item)
        if (!seen.has(key)) {
          next.push({ key, item, phase: "entering" })
        }
      }
      return next
    })
  }, [items, getKey])

  React.useEffect(() => {
    if (!entries.some((entry) => entry.phase === "exiting")) {
      return
    }
    const timer = window.setTimeout(() => {
      setEntries((current) => current.filter((entry) => entry.phase !== "exiting"))
    }, duration + 40)
    timerRef.current = timer
    return () => {
      window.clearTimeout(timer)
      timerRef.current = null
    }
  }, [entries, duration])

  return (
    <ul
      data-slot="animated-list"
      data-orientation={orientation}
      className={entries.length === 0 ? "hidden" : className}
    >
      {entries.map((entry) => (
        <AnimatedListItem
          key={entry.key}
          phase={entry.phase}
          className={itemClassName}
          duration={duration}
          orientation={orientation}
        >
          {children(entry.item, { exiting: entry.phase === "exiting" })}
        </AnimatedListItem>
      ))}
    </ul>
  )
}

export { AnimatedList }
export type { AnimatedListProps }
