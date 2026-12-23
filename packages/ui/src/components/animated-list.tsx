import * as React from "react"

import {
  MOTION_EASE as EASE,
  SIZE_EPSILON,
  onAnimationFinish,
  prefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "#lib/motion"
import { cn } from "#lib/utils"

type ListKey = string | number

type EntryPhase = "entering" | "exiting" | "present"

type EntryRect = {
  left: number
  top: number
  width: number
  height: number
}

type AnimatedListEntry<T> = {
  key: ListKey
  item: T
  phase: EntryPhase
  exitRect?: EntryRect
}

type AnimatedListProps<T> = {
  items: readonly T[]
  getKey: (item: T) => ListKey
  children: (item: T, state: { exiting: boolean }) => React.ReactNode
  className?: string
  itemClassName?: string
  duration?: number
  orientation?: "horizontal" | "vertical"
}

type ItemAnimations = {
  enter?: Animation
  exit?: Animation
  flip?: Animation
}

type PendingFlip<T> = {
  oldRects: Map<ListKey, EntryRect>
  oldHeight: number
  newKeys: Set<ListKey>
  newExiting: Set<ListKey>
  resurrected: Map<ListKey, number>
  targetEntries: AnimatedListEntry<T>[]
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
  const listRef = React.useRef<HTMLUListElement | null>(null)
  const itemRefsRef = React.useRef(new Map<ListKey, HTMLLIElement>())
  const itemAnimationsRef = React.useRef(new Map<ListKey, ItemAnimations>())
  const heightAnimationRef = React.useRef<Animation | null>(null)
  const rootLockSavedRef = React.useRef<{ height: string; alignContent: string } | null>(null)
  const previousKeysRef = React.useRef<ListKey[] | null>(null)
  const pendingRef = React.useRef<PendingFlip<T> | null>(null)
  const mountedRef = React.useRef(false)

  const cancelItemAnimation = (key: ListKey, kind: keyof ItemAnimations) => {
    const animations = itemAnimationsRef.current.get(key)
    const animation = animations?.[kind]
    if (!animations || !animation) {
      return
    }
    delete animations[kind]
    if (!animations.enter && !animations.exit && !animations.flip) {
      itemAnimationsRef.current.delete(key)
    }
    animation.cancel()
  }

  const restoreRootLock = () => {
    const saved = rootLockSavedRef.current
    if (!saved) {
      return
    }
    rootLockSavedRef.current = null
    const list = listRef.current
    if (!list) {
      return
    }
    list.style.height = saved.height
    list.style.alignContent = saved.alignContent
  }

  const cancelHeightAnimation = () => {
    const animation = heightAnimationRef.current
    if (!animation) {
      return
    }
    heightAnimationRef.current = null
    restoreRootLock()
    animation.cancel()
  }

  const cancelAllItemAnimations = () => {
    for (const animations of itemAnimationsRef.current.values()) {
      animations.enter?.cancel()
      animations.exit?.cancel()
      animations.flip?.cancel()
    }
    itemAnimationsRef.current.clear()
  }

  const applyInstantEntries = (keyedItems: Array<{ item: T; key: ListKey }>) => {
    cancelHeightAnimation()
    cancelAllItemAnimations()
    setEntries(
      keyedItems.map(({ item, key }) => ({
        key,
        item,
        phase: "present" as const,
      })),
    )
  }

  useIsomorphicLayoutEffect(() => {
    const list = listRef.current
    if (!list) {
      return
    }

    const keyedItems = items.map((item) => ({ item, key: getKey(item) }))
    const nextKeys = keyedItems.map(({ key }) => key)
    const previousKeys = previousKeysRef.current

    if (previousKeys === null) {
      previousKeysRef.current = nextKeys
      return
    }

    const sameKeys =
      previousKeys.length === nextKeys.length &&
      previousKeys.every((key, index) => key === nextKeys[index])

    if (sameKeys) {
      previousKeysRef.current = nextKeys
      const nextItems = new Map(keyedItems.map(({ item, key }) => [key, item]))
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

    previousKeysRef.current = nextKeys

    const listRect = list.getBoundingClientRect()
    const originLeft = listRect.left + list.clientLeft
    const originTop = listRect.top + list.clientTop
    const oldRects = new Map<ListKey, EntryRect>()
    for (const [key, element] of itemRefsRef.current) {
      if (!element.isConnected) {
        continue
      }
      const rect = element.getBoundingClientRect()
      oldRects.set(key, {
        left: rect.left - originLeft,
        top: rect.top - originTop,
        width: rect.width,
        height: rect.height,
      })
    }
    const oldHeight = listRect.height

    const existingByKey = new Map(entries.map((entry) => [entry.key, entry]))
    const nextEntries: AnimatedListEntry<T>[] = []
    const usedKeys = new Set<ListKey>()
    const newKeys = new Set<ListKey>()
    const newExiting = new Set<ListKey>()
    const resurrected = new Map<ListKey, number>()

    for (const { item, key } of keyedItems) {
      if (usedKeys.has(key)) {
        continue
      }
      usedKeys.add(key)
      const existing = existingByKey.get(key)
      if (!existing) {
        newKeys.add(key)
        nextEntries.push({ key, item, phase: "entering" })
        continue
      }
      if (existing.phase === "exiting") {
        const element = itemRefsRef.current.get(key)
        const opacity = element ? Number.parseFloat(getComputedStyle(element).opacity) : 1
        resurrected.set(key, Number.isFinite(opacity) ? opacity : 1)
        nextEntries.push({ key, item, phase: "present" })
        continue
      }
      nextEntries.push({ ...existing, item })
    }

    for (const entry of entries) {
      if (usedKeys.has(entry.key)) {
        continue
      }
      if (entry.phase === "exiting") {
        nextEntries.push(entry)
        continue
      }
      newExiting.add(entry.key)
      nextEntries.push({
        ...entry,
        phase: "exiting",
        exitRect: oldRects.get(entry.key) ??
          entry.exitRect ?? { left: 0, top: 0, width: 0, height: 0 },
      })
    }

    const durationMs = Math.max(0, duration)
    const animatable = typeof list.animate === "function"
    if (prefersReducedMotion() || !animatable || durationMs <= 0) {
      pendingRef.current = null
      applyInstantEntries(keyedItems)
      return
    }

    pendingRef.current = {
      oldRects,
      oldHeight,
      newKeys,
      newExiting,
      resurrected,
      targetEntries: nextEntries,
    }
    setEntries(nextEntries)
  }, [items, getKey, entries, duration])

  useIsomorphicLayoutEffect(() => {
    const pending = pendingRef.current
    if (!pending || entries !== pending.targetEntries) {
      return
    }
    pendingRef.current = null
    const list = listRef.current
    if (!list) {
      return
    }

    const keyedItems = items.map((item) => ({ item, key: getKey(item) }))
    const durationMs = Math.max(0, duration)
    const animatable =
      typeof list.animate === "function" &&
      entries.every((entry) => {
        if (entry.phase === "exiting" && !pending.newExiting.has(entry.key)) {
          return true
        }
        const element = itemRefsRef.current.get(entry.key)
        return !element || typeof element.animate === "function"
      })

    if (prefersReducedMotion() || !animatable || durationMs <= 0) {
      applyInstantEntries(keyedItems)
      return
    }

    cancelHeightAnimation()

    const enterDuration = Math.max(80, durationMs - 20)
    const exitDuration = Math.max(80, Math.min(160, durationMs - 40))
    const flipDuration = Math.max(100, durationMs)

    for (const entry of entries) {
      if (entry.phase === "exiting") {
        continue
      }
      if (pending.newKeys.has(entry.key)) {
        continue
      }
      cancelItemAnimation(entry.key, "flip")
      if (pending.resurrected.has(entry.key)) {
        cancelItemAnimation(entry.key, "exit")
      }
    }

    for (const key of pending.newExiting) {
      const element = itemRefsRef.current.get(key)
      if (!element) {
        continue
      }
      const computedOpacity = Number.parseFloat(getComputedStyle(element).opacity)
      const startOpacity = Number.isFinite(computedOpacity) ? computedOpacity : 1
      cancelItemAnimation(key, "enter")
      cancelItemAnimation(key, "flip")
      if (typeof element.animate !== "function") {
        continue
      }
      const exitAnimation = element.animate([{ opacity: startOpacity }, { opacity: 0 }], {
        duration: exitDuration,
        easing: EASE,
        fill: "both",
      })
      let animationSet = itemAnimationsRef.current.get(key)
      if (!animationSet) {
        animationSet = {}
        itemAnimationsRef.current.set(key, animationSet)
      }
      animationSet.exit = exitAnimation
      onAnimationFinish(exitAnimation, () => {
        const current = itemAnimationsRef.current.get(key)
        if (!current || current.exit !== exitAnimation) {
          return
        }
        delete current.exit
        if (!current.enter && !current.flip) {
          itemAnimationsRef.current.delete(key)
        }
        if (!mountedRef.current) {
          return
        }
        setEntries((currentEntries) =>
          currentEntries.filter((entry) => !(entry.key === key && entry.phase === "exiting")),
        )
      })
    }

    for (const key of pending.newKeys) {
      const element = itemRefsRef.current.get(key)
      if (!element || typeof element.animate !== "function") {
        continue
      }
      const enterAnimation = element.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: enterDuration,
        easing: EASE,
        fill: "both",
      })
      let animationSet = itemAnimationsRef.current.get(key)
      if (!animationSet) {
        animationSet = {}
        itemAnimationsRef.current.set(key, animationSet)
      }
      animationSet.enter = enterAnimation
      onAnimationFinish(enterAnimation, () => {
        const current = itemAnimationsRef.current.get(key)
        if (!current || current.enter !== enterAnimation) {
          return
        }
        delete current.enter
        if (!current.exit && !current.flip) {
          itemAnimationsRef.current.delete(key)
        }
        enterAnimation.cancel()
        if (!mountedRef.current) {
          return
        }
        setEntries((currentEntries) =>
          currentEntries.map((entry) =>
            entry.key === key && entry.phase === "entering"
              ? { ...entry, phase: "present" }
              : entry,
          ),
        )
      })
    }

    for (const [key, oldOpacity] of pending.resurrected) {
      if (oldOpacity >= 0.99) {
        continue
      }
      const element = itemRefsRef.current.get(key)
      if (!element || typeof element.animate !== "function") {
        continue
      }
      const fadeAnimation = element.animate([{ opacity: oldOpacity }, { opacity: 1 }], {
        duration: enterDuration,
        easing: EASE,
        fill: "both",
      })
      let animationSet = itemAnimationsRef.current.get(key)
      if (!animationSet) {
        animationSet = {}
        itemAnimationsRef.current.set(key, animationSet)
      }
      animationSet.enter = fadeAnimation
      onAnimationFinish(fadeAnimation, () => {
        const current = itemAnimationsRef.current.get(key)
        if (!current || current.enter !== fadeAnimation) {
          return
        }
        delete current.enter
        if (!current.exit && !current.flip) {
          itemAnimationsRef.current.delete(key)
        }
        fadeAnimation.cancel()
      })
    }

    const nextListRect = list.getBoundingClientRect()
    const nextOriginLeft = nextListRect.left + list.clientLeft
    const nextOriginTop = nextListRect.top + list.clientTop
    const nextHeight = nextListRect.height

    for (const entry of entries) {
      if (entry.phase === "exiting" || pending.newKeys.has(entry.key)) {
        continue
      }
      const oldRect = pending.oldRects.get(entry.key)
      const element = itemRefsRef.current.get(entry.key)
      if (!oldRect || !element || typeof element.animate !== "function") {
        continue
      }
      const rect = element.getBoundingClientRect()
      const dx = oldRect.left - (rect.left - nextOriginLeft)
      const dy = oldRect.top - (rect.top - nextOriginTop)
      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        continue
      }
      const flipAnimation = element.animate(
        [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0px, 0px)" }],
        {
          duration: flipDuration,
          easing: EASE,
          fill: "both",
        },
      )
      let animationSet = itemAnimationsRef.current.get(entry.key)
      if (!animationSet) {
        animationSet = {}
        itemAnimationsRef.current.set(entry.key, animationSet)
      }
      animationSet.flip = flipAnimation
      onAnimationFinish(flipAnimation, () => {
        const current = itemAnimationsRef.current.get(entry.key)
        if (!current || current.flip !== flipAnimation) {
          return
        }
        delete current.flip
        if (!current.enter && !current.exit) {
          itemAnimationsRef.current.delete(entry.key)
        }
        flipAnimation.cancel()
      })
    }

    if (Math.abs(nextHeight - pending.oldHeight) < SIZE_EPSILON) {
      return
    }

    rootLockSavedRef.current = {
      height: list.style.height,
      alignContent: list.style.alignContent,
    }
    list.style.height = `${pending.oldHeight}px`
    list.style.alignContent = "start"
    const heightAnimation = list.animate(
      [{ height: `${pending.oldHeight}px` }, { height: `${nextHeight}px` }],
      {
        duration: flipDuration,
        easing: EASE,
        fill: "both",
      },
    )
    heightAnimationRef.current = heightAnimation
    onAnimationFinish(heightAnimation, () => {
      if (heightAnimationRef.current !== heightAnimation) {
        return
      }
      heightAnimationRef.current = null
      restoreRootLock()
      heightAnimation.cancel()
    })
  }, [entries, items, getKey, duration])

  useIsomorphicLayoutEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      cancelHeightAnimation()
      cancelAllItemAnimations()
      pendingRef.current = null
    }
  }, [])

  const hasExiting = entries.some((entry) => entry.phase === "exiting")
  const hasDivideY = typeof className === "string" && className.split(/\s+/).includes("divide-y")
  let lastPresentKey: ListKey | null = null
  for (const entry of entries) {
    if (entry.phase !== "exiting") {
      lastPresentKey = entry.key
    }
  }

  return (
    <ul
      ref={(node) => {
        listRef.current = node
      }}
      data-slot="animated-list"
      data-orientation={orientation}
      className={cn("relative", entries.length === 0 ? "hidden" : className)}
    >
      {entries.map((entry) => {
        const exiting = entry.phase === "exiting"
        const suppressDivider = hasExiting && hasDivideY && !exiting && entry.key === lastPresentKey
        const exitStyle =
          exiting && entry.exitRect
            ? {
                position: "absolute" as const,
                left: `${entry.exitRect.left}px`,
                top: `${entry.exitRect.top}px`,
                width: `${entry.exitRect.width}px`,
                height: `${entry.exitRect.height}px`,
                margin: 0,
                boxSizing: "border-box" as const,
              }
            : undefined
        return (
          <li
            key={entry.key}
            ref={(node) => {
              if (node) {
                itemRefsRef.current.set(entry.key, node)
              } else {
                itemRefsRef.current.delete(entry.key)
              }
            }}
            data-slot="animated-list-item"
            data-state={exiting ? "exiting" : entry.phase === "entering" ? "entering" : "open"}
            aria-hidden={exiting ? true : undefined}
            inert={exiting}
            style={exitStyle}
            className={cn(
              "block min-w-0",
              exiting && "pointer-events-none",
              suppressDivider && "border-b-0",
              itemClassName,
            )}
          >
            {children(entry.item, { exiting })}
          </li>
        )
      })}
    </ul>
  )
}

export { AnimatedList }
export type { AnimatedListProps }
