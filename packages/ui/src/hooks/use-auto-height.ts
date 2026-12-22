import * as React from "react"

const reducedMotionQuery = "(prefers-reduced-motion: reduce)"

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia(reducedMotionQuery).matches

type AutoSizeOptions = {
  width?: boolean
  height?: boolean
}

const useAutoSize = <T extends HTMLElement>({
  width = false,
  height = true,
}: AutoSizeOptions = {}) => {
  const outerRef = React.useRef<T | null>(null)
  const innerRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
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
    let overflowXBefore = ""
    let overflowYBefore = ""
    let flexGrowBefore = ""
    let flexShrinkBefore = ""
    let flexBasisBefore = ""
    let stylesLocked = false

    const restoreStyles = () => {
      if (!stylesLocked) {
        return
      }
      stylesLocked = false
      outer.style.overflowX = overflowXBefore
      outer.style.overflowY = overflowYBefore
      inner.style.flexGrow = flexGrowBefore
      inner.style.flexShrink = flexShrinkBefore
      inner.style.flexBasis = flexBasisBefore
    }

    const clearAnimation = () => {
      if (!animation) {
        return
      }
      const current = animation
      animation = null
      current.cancel()
      restoreStyles()
    }

    const lockStyles = () => {
      if (stylesLocked) {
        return
      }
      stylesLocked = true
      overflowXBefore = outer.style.overflowX
      overflowYBefore = outer.style.overflowY
      outer.style.overflowX = "hidden"
      outer.style.overflowY = "hidden"
      flexGrowBefore = inner.style.flexGrow
      flexShrinkBefore = inner.style.flexShrink
      flexBasisBefore = inner.style.flexBasis
      // Keep the measured child at its natural size while the outer box animates.
      // Otherwise a flex-grow child (the Card inner) tracks the outer height.
      // That makes the ResizeObserver retarget the animation every frame.
      inner.style.flexGrow = "0"
      inner.style.flexShrink = "0"
      inner.style.flexBasis = "auto"
    }

    const animateOuter = (
      fromWidth: number,
      fromHeight: number,
      toWidth: number,
      toHeight: number,
      animateWidth: boolean,
      animateHeight: boolean,
    ) => {
      const widthDistance = animateWidth ? Math.abs(toWidth - fromWidth) : 0
      const heightDistance = animateHeight ? Math.abs(toHeight - fromHeight) : 0
      const distance = Math.max(widthDistance, heightDistance)

      if (distance < 0.5 || typeof outer.animate !== "function" || prefersReducedMotion()) {
        if (animateWidth) {
          lastOuterWidth = toWidth
        }
        if (animateHeight) {
          lastOuterHeight = toHeight
        }
        return
      }

      const duration = Math.min(300, Math.max(160, 140 + distance * 0.4))
      const from: Keyframe = {}
      const to: Keyframe = {}
      if (animateWidth) {
        from.width = `${fromWidth}px`
        to.width = `${toWidth}px`
      }
      if (animateHeight) {
        from.height = `${fromHeight}px`
        to.height = `${toHeight}px`
      }

      lockStyles()
      const current = outer.animate([from, to], {
        duration,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      })
      animation = current
      animationAxes = { width: animateWidth, height: animateHeight }
      current.addEventListener(
        "finish",
        () => {
          if (animation !== current) {
            return
          }
          animation = null
          restoreStyles()
          const rect = outer.getBoundingClientRect()
          lastOuterWidth = rect.width
          lastOuterHeight = rect.height
        },
        { once: true },
      )
      current.addEventListener(
        "cancel",
        () => {
          if (animation !== current) {
            return
          }
          animation = null
          restoreStyles()
        },
        { once: true },
      )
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

      const widthChanged = Math.abs(innerWidth - lastInnerWidth) > 0.5
      const heightChanged = Math.abs(innerHeight - lastInnerHeight) > 0.5
      if (!widthChanged && !heightChanged) {
        return
      }

      const currentOuter = outer.getBoundingClientRect()
      const animateWidth = width && widthChanged
      const animateHeight = height && heightChanged
      const fromWidth = animation ? currentOuter.width : lastOuterWidth
      const fromHeight = animation ? currentOuter.height : lastOuterHeight
      const animatingWidth = animation !== null && animationAxes.width
      const animatingHeight = animation !== null && animationAxes.height

      if (!animateWidth && !animatingWidth) {
        lastOuterWidth = currentOuter.width
        chromeWidth = currentOuter.width - innerWidth
      }
      if (!animateHeight && !animatingHeight) {
        lastOuterHeight = currentOuter.height
        chromeHeight = currentOuter.height - innerHeight
      }

      const targetWidth = innerWidth + chromeWidth
      const targetHeight = innerHeight + chromeHeight
      lastInnerWidth = innerWidth
      lastInnerHeight = innerHeight

      if (!animateWidth && !animateHeight) {
        return
      }

      clearAnimation()
      animateOuter(fromWidth, fromHeight, targetWidth, targetHeight, animateWidth, animateHeight)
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
