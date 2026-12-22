import * as React from "react"

const reducedMotionQuery = "(prefers-reduced-motion: reduce)"

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia(reducedMotionQuery).matches

const useAutoHeight = <T extends HTMLElement>() => {
  const outerRef = React.useRef<T | null>(null)
  const innerRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner || typeof ResizeObserver === "undefined") {
      return () => {
        outer?.style.removeProperty("overflow")
      }
    }

    let initialized = false
    let lastInnerWidth = 0
    let lastInnerHeight = 0
    let lastOuterHeight = 0
    let chrome = 0
    let animation: Animation | null = null
    let overflowBefore = ""

    const clearAnimation = () => {
      if (!animation) {
        return
      }
      const current = animation
      animation = null
      current.cancel()
      outer.style.overflow = overflowBefore
    }

    const animateOuter = (from: number, to: number) => {
      if (
        Math.abs(to - from) < 0.5 ||
        typeof outer.animate !== "function" ||
        prefersReducedMotion()
      ) {
        lastOuterHeight = to
        return
      }
      const distance = Math.abs(to - from)
      const duration = Math.min(280, Math.max(160, 140 + distance * 0.4))
      overflowBefore = outer.style.overflow
      outer.style.overflow = "hidden"
      const current = outer.animate([{ height: `${from}px` }, { height: `${to}px` }], {
        duration,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      })
      animation = current
      current.addEventListener(
        "finish",
        () => {
          if (animation !== current) {
            return
          }
          animation = null
          outer.style.overflow = overflowBefore
          lastOuterHeight = outer.getBoundingClientRect().height
        },
        { once: true },
      )
      current.addEventListener(
        "cancel",
        () => {
          if (animation === current) {
            animation = null
            outer.style.overflow = overflowBefore
          }
        },
        { once: true },
      )
    }

    const observer = new ResizeObserver(() => {
      const innerRect = inner.getBoundingClientRect()
      const innerWidth = innerRect.width
      const innerHeight = innerRect.height

      if (!initialized) {
        initialized = true
        lastInnerWidth = innerWidth
        lastInnerHeight = innerHeight
        lastOuterHeight = outer.getBoundingClientRect().height
        chrome = lastOuterHeight - innerHeight
        return
      }

      if (Math.abs(innerWidth - lastInnerWidth) > 0.5) {
        lastInnerWidth = innerWidth
        clearAnimation()
        const outerHeight = outer.getBoundingClientRect().height
        chrome = outerHeight - innerHeight
        lastInnerHeight = innerHeight
        lastOuterHeight = outerHeight
        return
      }

      if (Math.abs(innerHeight - lastInnerHeight) < 0.5) {
        return
      }

      const from = animation ? outer.getBoundingClientRect().height : lastOuterHeight
      const naturalOuterHeight = animation
        ? innerHeight + chrome
        : outer.getBoundingClientRect().height
      if (animation) {
        clearAnimation()
      }
      lastInnerHeight = innerHeight
      lastOuterHeight = naturalOuterHeight
      chrome = naturalOuterHeight - innerHeight
      animateOuter(from, naturalOuterHeight)
    })

    observer.observe(inner)
    return () => {
      observer.disconnect()
      clearAnimation()
    }
  }, [])

  return { outerRef, innerRef }
}

export { useAutoHeight }
