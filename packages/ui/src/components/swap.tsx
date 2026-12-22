import * as React from "react"

import type { WithClassName } from "#lib/props"

import {
  MOTION_EASE as EASE,
  SIZE_EPSILON,
  onAnimationFinish,
  prefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "#lib/motion"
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

type Size = {
  width: number
  height: number
}

type SavedRootStyles = {
  width: string
  height: string
  overflow: string
}

type SavedLayerStyles = {
  position: string
  width: string
  height: string
  maxWidth: string
  left: string
  top: string
  right: string
  bottom: string
}

const canAnimate = (element: HTMLElement | null) =>
  element !== null && typeof element.animate === "function"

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
  const rootRef = React.useRef<HTMLElement | null>(null)
  const currentRef = React.useRef<HTMLElement | null>(null)
  const exitingRef = React.useRef<HTMLElement | null>(null)
  const rootAnimationRef = React.useRef<Animation | null>(null)
  const currentAnimationRef = React.useRef<Animation | null>(null)
  const exitingAnimationRef = React.useRef<Animation | null>(null)
  const rootLockSavedRef = React.useRef<SavedRootStyles | null>(null)
  const currentLockElRef = React.useRef<HTMLElement | null>(null)
  const currentLockSavedRef = React.useRef<SavedLayerStyles | null>(null)
  const lastRootSizeRef = React.useRef<Size | null>(null)
  const lastLayerSizeRef = React.useRef<Size | null>(null)
  const initializedRef = React.useRef(false)
  const processedKeyRef = React.useRef(swapKey)
  const mountedRef = React.useRef(false)

  if (lastRef.current.key !== swapKey) {
    const previous = lastRef.current
    lastRef.current = { key: swapKey, node: children }
    setExiting(previous)
  } else {
    lastRef.current.node = children
  }

  const cancelAnimation = (ref: { current: Animation | null }) => {
    const animation = ref.current
    if (!animation) {
      return
    }
    ref.current = null
    animation.cancel()
  }

  const restoreRootLock = (root: HTMLElement | null) => {
    const saved = rootLockSavedRef.current
    if (!saved) {
      return
    }
    rootLockSavedRef.current = null
    if (!root) {
      return
    }
    root.style.width = saved.width
    root.style.height = saved.height
    root.style.overflow = saved.overflow
  }

  const lockRootStyles = (root: HTMLElement) => {
    if (rootLockSavedRef.current) {
      return
    }
    rootLockSavedRef.current = {
      width: root.style.width,
      height: root.style.height,
      overflow: root.style.overflow,
    }
  }

  const restoreCurrentLock = () => {
    const saved = currentLockSavedRef.current
    const element = currentLockElRef.current
    currentLockSavedRef.current = null
    currentLockElRef.current = null
    if (!saved || !element) {
      return
    }
    element.style.position = saved.position
    element.style.width = saved.width
    element.style.height = saved.height
    element.style.maxWidth = saved.maxWidth
    element.style.left = saved.left
    element.style.top = saved.top
    element.style.right = saved.right
    element.style.bottom = saved.bottom
  }

  const lockCurrentStyles = (element: HTMLElement) => {
    if (currentLockElRef.current !== element || !currentLockSavedRef.current) {
      restoreCurrentLock()
      currentLockElRef.current = element
      currentLockSavedRef.current = {
        position: element.style.position,
        width: element.style.width,
        height: element.style.height,
        maxWidth: element.style.maxWidth,
        left: element.style.left,
        top: element.style.top,
        right: element.style.right,
        bottom: element.style.bottom,
      }
    }
    element.style.position = "absolute"
    element.style.left = "0"
    element.style.top = "0"
    element.style.right = "auto"
    element.style.bottom = "auto"
    element.style.maxWidth = "none"
  }

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current
    const current = currentRef.current
    if (!root || !current) {
      return
    }

    if (!initializedRef.current) {
      initializedRef.current = true
      processedKeyRef.current = swapKey
      const rootRect = root.getBoundingClientRect()
      const layerRect = current.getBoundingClientRect()
      lastRootSizeRef.current = { width: rootRect.width, height: rootRect.height }
      lastLayerSizeRef.current = { width: layerRect.width, height: layerRect.height }
      return
    }

    if (processedKeyRef.current === swapKey) {
      if (!rootAnimationRef.current && !rootLockSavedRef.current && !currentLockSavedRef.current) {
        const rootRect = root.getBoundingClientRect()
        const layerRect = current.getBoundingClientRect()
        lastRootSizeRef.current = { width: rootRect.width, height: rootRect.height }
        lastLayerSizeRef.current = { width: layerRect.width, height: layerRect.height }
      }
      return
    }

    processedKeyRef.current = swapKey

    const exitingElement = exitingRef.current
    const exitingSnapshot = exiting
    const previousLayerSize = lastLayerSizeRef.current

    const liveRootRect = root.getBoundingClientRect()
    const fromRoot = rootAnimationRef.current
      ? { width: liveRootRect.width, height: liveRootRect.height }
      : (lastRootSizeRef.current ?? { width: liveRootRect.width, height: liveRootRect.height })

    cancelAnimation(rootAnimationRef)
    cancelAnimation(currentAnimationRef)
    cancelAnimation(exitingAnimationRef)
    restoreCurrentLock()
    restoreRootLock(root)

    const targetRootRect = root.getBoundingClientRect()
    const targetLayerRect = current.getBoundingClientRect()
    const targetRoot = { width: targetRootRect.width, height: targetRootRect.height }
    const targetLayer = { width: targetLayerRect.width, height: targetLayerRect.height }
    const oldLayer = previousLayerSize ?? targetLayer

    lastRootSizeRef.current = targetRoot
    lastLayerSizeRef.current = targetLayer

    if (exitingElement && !block) {
      exitingElement.style.left = "0"
      exitingElement.style.top = "0"
      exitingElement.style.width = `${oldLayer.width}px`
      exitingElement.style.height = `${oldLayer.height}px`
    }

    const durationMs = Math.max(0, duration)
    const animatable =
      canAnimate(root) && canAnimate(current) && (!exitingElement || canAnimate(exitingElement))

    if (prefersReducedMotion() || !animatable || durationMs <= 0) {
      setExiting(null)
      return
    }

    const widthChanged = Math.abs(targetRoot.width - fromRoot.width) >= SIZE_EPSILON
    const heightChanged = Math.abs(targetRoot.height - fromRoot.height) >= SIZE_EPSILON
    const parentStyle = root.parentElement ? getComputedStyle(root.parentElement) : null
    const parentDisplay = parentStyle?.display ?? ""
    const isFlexOrGridItem = parentDisplay.includes("flex") || parentDisplay.includes("grid")
    let verticalFactor = 0
    if (!block && heightChanged) {
      if (isFlexOrGridItem) {
        const alignSelf = getComputedStyle(root).alignSelf
        const alignment = alignSelf !== "auto" ? alignSelf : parentStyle?.alignItems
        if (alignment === "center") {
          verticalFactor = 1
        } else if (alignment === "end" || alignment === "flex-end" || alignment === "self-end") {
          verticalFactor = 2
        }
      } else if (getComputedStyle(root).verticalAlign === "middle") {
        verticalFactor = 1
      }
    }
    const verticalNudge =
      verticalFactor === 0 ? 0 : ((targetRoot.height - fromRoot.height) / 2) * verticalFactor

    if (block) {
      if (heightChanged) {
        lockRootStyles(root)
        root.style.height = `${fromRoot.height}px`
        root.style.overflow = "hidden"
        const heightAnimation = root.animate(
          [{ height: `${fromRoot.height}px` }, { height: `${targetRoot.height}px` }],
          {
            duration: durationMs,
            easing: EASE,
            fill: "both",
          },
        )
        rootAnimationRef.current = heightAnimation
        onAnimationFinish(heightAnimation, () => {
          if (rootAnimationRef.current !== heightAnimation) {
            return
          }
          rootAnimationRef.current = null
          restoreRootLock(root)
          heightAnimation.cancel()
        })
      }
    } else if (widthChanged || heightChanged) {
      lockRootStyles(root)
      lockCurrentStyles(current)
      current.style.width = `${targetLayer.width}px`
      current.style.height = `${targetLayer.height}px`
      root.style.width = `${fromRoot.width}px`
      root.style.height = `${fromRoot.height}px`

      const fromFrame: Keyframe = {}
      const toFrame: Keyframe = {}
      if (widthChanged) {
        fromFrame.width = `${fromRoot.width}px`
        toFrame.width = `${targetRoot.width}px`
      }
      if (heightChanged) {
        fromFrame.height = `${fromRoot.height}px`
        toFrame.height = `${targetRoot.height}px`
      }

      const geometryAnimation = root.animate([fromFrame, toFrame], {
        duration: durationMs,
        easing: EASE,
        fill: "both",
      })
      rootAnimationRef.current = geometryAnimation
      onAnimationFinish(geometryAnimation, () => {
        if (rootAnimationRef.current !== geometryAnimation) {
          return
        }
        rootAnimationRef.current = null
        restoreCurrentLock()
        restoreRootLock(root)
        geometryAnimation.cancel()
      })
    }

    const enterDuration = Math.max(80, durationMs - 20)
    const exitDuration = Math.max(60, durationMs - 40)
    const layerEnterDuration = verticalNudge === 0 ? enterDuration : durationMs
    const layerExitDuration = verticalNudge === 0 ? exitDuration : durationMs
    const currentFrom: Keyframe = { opacity: 0, transform: "translateY(4px)" }
    const currentTo: Keyframe = { opacity: 1, transform: "translateY(0)" }
    if (verticalNudge !== 0) {
      current.style.top = `${-verticalNudge}px`
      currentFrom.top = `${-verticalNudge}px`
      currentTo.top = "0px"
    }

    const currentAnimation = current.animate([currentFrom, currentTo], {
      duration: layerEnterDuration,
      easing: EASE,
      fill: "both",
    })
    currentAnimationRef.current = currentAnimation
    onAnimationFinish(currentAnimation, () => {
      if (currentAnimationRef.current !== currentAnimation) {
        return
      }
      currentAnimationRef.current = null
      currentAnimation.cancel()
    })

    if (exitingElement) {
      const exitingKey = exitingSnapshot?.key
      const exitingFrom: Keyframe = { opacity: 1, transform: "translateY(0)" }
      const exitingTo: Keyframe = { opacity: 0, transform: "translateY(-4px)" }
      if (verticalNudge !== 0) {
        exitingFrom.top = "0px"
        exitingTo.top = `${verticalNudge}px`
      }
      const exitingAnimation = exitingElement.animate([exitingFrom, exitingTo], {
        duration: layerExitDuration,
        easing: EASE,
        fill: "both",
      })
      exitingAnimationRef.current = exitingAnimation
      onAnimationFinish(exitingAnimation, () => {
        if (exitingAnimationRef.current !== exitingAnimation) {
          return
        }
        exitingAnimationRef.current = null
        if (!mountedRef.current) {
          return
        }
        setExiting((snapshot) =>
          snapshot !== null && snapshot.key === exitingKey ? null : snapshot,
        )
      })
    }
  })

  useIsomorphicLayoutEffect(() => {
    mountedRef.current = true
    const root = rootRef.current
    let resizeObserver: ResizeObserver | null = null

    if (root && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        if (rootAnimationRef.current || rootLockSavedRef.current || currentLockSavedRef.current) {
          return
        }
        const rootRect = root.getBoundingClientRect()
        const layerRect = currentRef.current?.getBoundingClientRect()
        lastRootSizeRef.current = { width: rootRect.width, height: rootRect.height }
        if (layerRect) {
          lastLayerSizeRef.current = { width: layerRect.width, height: layerRect.height }
        }
      })
      resizeObserver.observe(root)
    }

    return () => {
      mountedRef.current = false
      resizeObserver?.disconnect()
      cancelAnimation(rootAnimationRef)
      cancelAnimation(currentAnimationRef)
      cancelAnimation(exitingAnimationRef)
      restoreCurrentLock()
      restoreRootLock(rootRef.current)
    }
  }, [])

  const layerClassName = cn(
    "min-w-0",
    block ? "block" : "inline-flex items-center whitespace-nowrap",
    contentClassName,
  )
  const exitingLayerClassName = cn(
    "pointer-events-none absolute top-0 left-0",
    block && "w-full",
    layerClassName,
  )
  const rootClassName = cn(
    block ? "relative block w-full" : "relative inline-flex align-middle",
    className,
  )

  const activeLayer = block ? (
    <div
      key={`current-${String(swapKey)}`}
      ref={(node) => {
        currentRef.current = node
      }}
      data-slot="swap-current"
      className={layerClassName}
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
      className={layerClassName}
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

  if (block || as === "div") {
    return (
      <div
        ref={(node) => {
          rootRef.current = node
        }}
        data-slot="swap"
        className={rootClassName}
        {...(props as React.ComponentProps<"div">)}
      >
        {activeLayer}
        {exitingLayer}
      </div>
    )
  }

  return (
    <span
      ref={(node) => {
        rootRef.current = node
      }}
      data-slot="swap"
      className={rootClassName}
      {...(props as React.ComponentProps<"span">)}
    >
      {activeLayer}
      {exitingLayer}
    </span>
  )
}

export { Swap }
export type { SwapProps }
