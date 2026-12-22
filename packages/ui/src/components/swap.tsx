import * as React from "react"

import type { WithClassName } from "#lib/props"

import { cn } from "#lib/utils"

type SwapKey = string | number | boolean

type SwapSnapshot = {
  key: SwapKey
  node: React.ReactNode
}

type SwapProps = WithClassName<Omit<React.ComponentProps<"span">, "children" | "ref">> & {
  swapKey: SwapKey
  children: React.ReactNode
  as?: "span" | "div"
  block?: boolean
  contentClassName?: string
  duration?: number
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

function Swap({
  swapKey,
  children,
  as,
  block = false,
  className,
  contentClassName,
  duration = 180,
  ...props
}: SwapProps) {
  const [exiting, setExiting] = React.useState<SwapSnapshot | null>(null)
  const lastRef = React.useRef<SwapSnapshot>({ key: swapKey, node: children })
  const currentRef = React.useRef<HTMLElement | null>(null)
  const exitingRef = React.useRef<HTMLElement | null>(null)
  const animatedKeyRef = React.useRef<SwapKey>(swapKey)

  if (lastRef.current.key !== swapKey) {
    const previous = lastRef.current
    lastRef.current = { key: swapKey, node: children }
    setExiting(previous)
  } else {
    lastRef.current.node = children
  }

  React.useLayoutEffect(() => {
    const current = currentRef.current
    if (!current || animatedKeyRef.current === swapKey) {
      return
    }
    animatedKeyRef.current = swapKey

    if (prefersReducedMotion() || typeof current.animate !== "function") {
      setExiting(null)
      return
    }

    const previous = exitingRef.current
    current.animate(
      [
        { opacity: 0, transform: "translateY(4px) scale(0.98)" },
        { opacity: 1, transform: "translateY(0) scale(1)" },
      ],
      {
        duration: Math.max(120, duration - 20),
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    )

    if (previous && typeof previous.animate === "function") {
      previous.animate(
        [
          { opacity: 1, transform: "translateY(0) scale(1)" },
          { opacity: 0, transform: "translateY(-4px) scale(0.98)" },
        ],
        {
          duration: Math.max(100, duration - 40),
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        },
      )
    }
  }, [swapKey, duration])

  React.useEffect(() => {
    if (!exiting) {
      return
    }
    if (prefersReducedMotion()) {
      setExiting(null)
      return
    }
    const timer = window.setTimeout(() => {
      setExiting((current) => (current === exiting ? null : current))
    }, duration + 40)
    return () => {
      window.clearTimeout(timer)
    }
  }, [exiting, duration])

  const layerClassName = cn(
    "min-w-0",
    block ? "block" : "inline-flex items-center",
    contentClassName,
  )
  const exitingLayerClassName = cn(
    "pointer-events-none absolute",
    block ? "top-0 left-0 w-full" : "inset-0 flex items-center justify-center",
    layerClassName,
  )
  const activeLayer = block ? (
    <div
      key={`current-${String(swapKey)}`}
      ref={(node) => {
        currentRef.current = node
      }}
      data-slot="swap-current"
      className={cn("col-start-1 row-start-1", layerClassName)}
    >
      {children}
    </div>
  ) : (
    <span
      key={`current-${String(swapKey)}`}
      ref={(node) => {
        currentRef.current = node
      }}
      data-slot="swap-current"
      className={cn("col-start-1 row-start-1", layerClassName)}
    >
      {children}
    </span>
  )
  const exitingLayer = exiting ? (
    block ? (
      <div
        key={`exiting-${String(exiting.key)}`}
        ref={(node) => {
          exitingRef.current = node
        }}
        data-slot="swap-exiting"
        aria-hidden="true"
        inert
        className={exitingLayerClassName}
      >
        {exiting.node}
      </div>
    ) : (
      <span
        key={`exiting-${String(exiting.key)}`}
        ref={(node) => {
          exitingRef.current = node
        }}
        data-slot="swap-exiting"
        aria-hidden="true"
        inert
        className={exitingLayerClassName}
      >
        {exiting.node}
      </span>
    )
  ) : null

  const rootClassName = cn(
    block ? "relative grid w-full" : "relative inline-grid align-middle",
    className,
  )

  if (block || as === "div") {
    return (
      <div data-slot="swap" className={rootClassName} {...(props as React.ComponentProps<"div">)}>
        {activeLayer}
        {exitingLayer}
      </div>
    )
  }

  return (
    <span data-slot="swap" className={rootClassName} {...(props as React.ComponentProps<"span">)}>
      {activeLayer}
      {exitingLayer}
    </span>
  )
}

export { Swap }
export type { SwapProps }
