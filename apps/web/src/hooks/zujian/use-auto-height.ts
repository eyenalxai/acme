import * as React from "react"

import { MOTION_EASE, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/zujian/motion"

type AutoSizeOptions = {
  width?: boolean
  height?: boolean
}

type SavedStyles = {
  width: string
  height: string
  overflowX: string
  overflowY: string
  flexGrow: string
  flexShrink: string
  flexBasis: string
}

const useAutoSize = <T extends HTMLElement>({
  width = false,
  height = true,
}: AutoSizeOptions = {}) => {
  const outerRef = React.useRef<T | null>(null)
  const innerRef = React.useRef<HTMLDivElement | null>(null)

  useIsomorphicLayoutEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner || typeof ResizeObserver === "undefined") {
      return () => {
        // No observer was installed, so there is nothing to clean up.
      }
    }

    let initialized = false
    let lastInnerWidth = 0
    let lastInnerHeight = 0
    let lastOuterWidth = 0
    let lastOuterHeight = 0
    let chromeWidth = 0
    let chromeHeight = 0
    let animation: Animation | null = null
    let animationAxes = { width: false, height: false }
    let savedStyles: SavedStyles | null = null

    const restoreStyles = () => {
      const saved = savedStyles
      if (!saved) {
        return
      }
      savedStyles = null
      outer.style.width = saved.width
      outer.style.height = saved.height
      outer.style.overflowX = saved.overflowX
      outer.style.overflowY = saved.overflowY
      inner.style.flexGrow = saved.flexGrow
      inner.style.flexShrink = saved.flexShrink
      inner.style.flexBasis = saved.flexBasis
    }

    const lockStyles = () => {
      if (savedStyles) {
        return
      }
      savedStyles = {
        width: outer.style.width,
        height: outer.style.height,
        overflowX: outer.style.overflowX,
        overflowY: outer.style.overflowY,
        flexGrow: inner.style.flexGrow,
        flexShrink: inner.style.flexShrink,
        flexBasis: inner.style.flexBasis,
      }
      outer.style.overflowX = "hidden"
      outer.style.overflowY = "hidden"
      inner.style.flexGrow = "0"
      inner.style.flexShrink = "0"
      inner.style.flexBasis = "auto"
    }

    const clearAnimation = () => {
      const current = animation
      if (!current) {
        return
      }
      animation = null
      restoreStyles()
      current.cancel()
    }

    const animateOuter = (
      animateWidth: boolean,
      animateHeight: boolean,
      fromWidth: number,
      fromHeight: number,
      targetWidth: number,
      targetHeight: number,
    ) => {
      const widthDistance = animateWidth ? Math.abs(targetWidth - fromWidth) : 0
      const heightDistance = animateHeight ? Math.abs(targetHeight - fromHeight) : 0
      const distance = Math.max(widthDistance, heightDistance)
      const canAnimate =
        distance >= 0.5 && typeof outer.animate === "function" && !prefersReducedMotion()

      if (!canAnimate) {
        if (animateWidth) {
          lastOuterWidth = targetWidth
        }
        if (animateHeight) {
          lastOuterHeight = targetHeight
        }
        return
      }

      const durationMs = Math.min(300, Math.max(160, 140 + distance * 0.4))
      const from: Keyframe = {}
      const to: Keyframe = {}

      lockStyles()

      if (animateWidth) {
        from.width = `${fromWidth}px`
        to.width = `${targetWidth}px`
        outer.style.width = `${fromWidth}px`
        lastOuterWidth = targetWidth
      }
      if (animateHeight) {
        from.height = `${fromHeight}px`
        to.height = `${targetHeight}px`
        outer.style.height = `${fromHeight}px`
        lastOuterHeight = targetHeight
      }

      const current = outer.animate([from, to], {
        duration: durationMs,
        easing: MOTION_EASE,
        fill: "both",
      })
      animation = current
      animationAxes = { width: animateWidth, height: animateHeight }

      const finish = () => {
        if (animation !== current) {
          return
        }
        animation = null
        restoreStyles()
        current.cancel()
      }
      const cancel = () => {
        if (animation !== current) {
          return
        }
        animation = null
        restoreStyles()
      }
      current.addEventListener("finish", finish, { once: true })
      current.addEventListener("cancel", cancel, { once: true })
    }

    const updateSize = (innerWidth: number, innerHeight: number, outerRect: DOMRect) => {
      const widthChanged = Math.abs(innerWidth - lastInnerWidth) > 0.5
      const heightChanged = Math.abs(innerHeight - lastInnerHeight) > 0.5
      if (!widthChanged && !heightChanged) {
        return
      }

      const wasAnimatingWidth = animation !== null && animationAxes.width
      const wasAnimatingHeight = animation !== null && animationAxes.height
      const animateWidth = width && (widthChanged || wasAnimatingWidth)
      const animateHeight = height && (heightChanged || wasAnimatingHeight)
      const fromWidth = wasAnimatingWidth ? outerRect.width : lastOuterWidth
      const fromHeight = wasAnimatingHeight ? outerRect.height : lastOuterHeight

      if (!animateWidth) {
        chromeWidth = outerRect.width - innerWidth
        lastOuterWidth = outerRect.width
      }
      if (!animateHeight) {
        chromeHeight = outerRect.height - innerHeight
        lastOuterHeight = outerRect.height
      }

      const targetWidth = innerWidth + chromeWidth
      const targetHeight = innerHeight + chromeHeight
      lastInnerWidth = innerWidth
      lastInnerHeight = innerHeight

      clearAnimation()

      if (!animateWidth && !animateHeight) {
        return
      }

      animateOuter(animateWidth, animateHeight, fromWidth, fromHeight, targetWidth, targetHeight)
    }

    const observer = new ResizeObserver(() => {
      const innerRect = inner.getBoundingClientRect()
      const outerRect = outer.getBoundingClientRect()
      const innerWidth = innerRect.width
      const innerHeight = innerRect.height

      if (!initialized) {
        initialized = true
        lastInnerWidth = innerWidth
        lastInnerHeight = innerHeight
        lastOuterWidth = outerRect.width
        lastOuterHeight = outerRect.height
        chromeWidth = outerRect.width - innerWidth
        chromeHeight = outerRect.height - innerHeight
        return
      }

      updateSize(innerWidth, innerHeight, outerRect)
    })

    observer.observe(inner)
    return () => {
      observer.disconnect()
      clearAnimation()
      restoreStyles()
    }
  }, [width, height])

  return { outerRef, innerRef }
}

const useAutoHeight = <T extends HTMLElement>() => useAutoSize<T>({ height: true })

export { useAutoHeight, useAutoSize }
