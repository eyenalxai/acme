import * as React from "react"

const MOTION_EASE = "cubic-bezier(0.22, 1, 0.36, 1)"
const SIZE_EPSILON = 0.5

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect

const onAnimationFinish = (animation: Animation, callback: () => void) => {
  const controller = new AbortController()
  animation.addEventListener(
    "finish",
    () => {
      controller.abort()
      callback()
    },
    { once: true, signal: controller.signal },
  )
  animation.addEventListener(
    "cancel",
    () => {
      controller.abort()
    },
    { once: true, signal: controller.signal },
  )
}

export {
  MOTION_EASE,
  SIZE_EPSILON,
  onAnimationFinish,
  prefersReducedMotion,
  useIsomorphicLayoutEffect,
}
