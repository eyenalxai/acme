import * as React from "react"

import { cn } from "@/lib/zujian/utils"

type AnimatedNumberProps = {
  value: number
  format?: (value: number) => string
  duration?: number
  className?: string
}

const defaultFormat = (value: number) => String(Math.round(value))

const useAnimatedNumber = (target: number, duration: number) => {
  const [display, setDisplay] = React.useState(target)
  const displayRef = React.useRef(target)

  React.useEffect(() => {
    const from = displayRef.current
    if (Object.is(from, target)) {
      return
    }

    const reduce =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reduce || typeof requestAnimationFrame !== "function") {
      displayRef.current = target
      setDisplay(target)
      return
    }

    const start = typeof performance === "undefined" ? Date.now() : performance.now()
    const delta = target - from
    let frame = 0

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      if (progress >= 1) {
        displayRef.current = target
        setDisplay(target)
        return
      }
      const eased = 1 - Math.pow(1 - progress, 3)
      const next = from + delta * eased
      displayRef.current = next
      setDisplay(next)
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
    }
  }, [target, duration])

  return display
}

type ParsedNumericText = {
  value: number
  format: (value: number) => string
}

const parseNumericText = (text: string): ParsedNumericText | null => {
  const tokens = text.match(/-?\d[\d.,]*/g)
  if (tokens === null || tokens.length !== 1) {
    return null
  }
  const raw = tokens[0]
  const index = text.indexOf(raw)
  const prefix = text.slice(0, index)
  const suffix = text.slice(index + raw.length)

  const lastDot = raw.lastIndexOf(".")
  const lastComma = raw.lastIndexOf(",")
  const separator = Math.max(lastDot, lastComma)
  let decimalSeparator: string | null = null
  let grouping = false

  if (separator !== -1) {
    const digitsAfter = raw.length - separator - 1
    const otherSeparator = separator === lastDot ? lastComma : lastDot
    const grouped = digitsAfter === 3 && otherSeparator === -1 && raw.length > 4
    if (grouped) {
      grouping = true
    } else {
      decimalSeparator = raw.charAt(separator)
    }
  }

  const decimals = decimalSeparator === null ? 0 : raw.length - separator - 1
  const integerPart =
    decimalSeparator === null
      ? raw.replace(/[.,]/g, "")
      : raw.slice(0, separator).replace(/[.,]/g, "")
  const fractionPart = decimalSeparator === null ? "" : raw.slice(separator + 1)
  const normalized = fractionPart === "" ? integerPart : `${integerPart}.${fractionPart}`
  const value = Number(normalized)
  if (!Number.isFinite(value)) {
    return null
  }

  const formatter = new Intl.NumberFormat(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: grouping,
  })

  return {
    value,
    format: (next) => `${prefix}${formatter.format(next)}${suffix}`,
  }
}

function AnimatedNumber({
  value,
  format = defaultFormat,
  duration = 260,
  className,
}: AnimatedNumberProps) {
  const display = useAnimatedNumber(value, duration)
  const targetText = format(value)
  const displayText = format(display)
  const settled = display === value || displayText === targetText

  return (
    <span className={cn("tabular-nums", className)}>
      {settled ? (
        targetText
      ) : (
        <>
          <span className="sr-only">{targetText}</span>
          <span aria-hidden="true">{displayText}</span>
        </>
      )}
    </span>
  )
}

type AnimatedNumberTextProps = {
  text: string
  duration?: number
  className?: string
}

function AnimatedNumberText({ text, duration = 260, className }: AnimatedNumberTextProps) {
  const parsed = React.useMemo(() => parseNumericText(text), [text])
  const display = useAnimatedNumber(parsed?.value ?? 0, duration)

  if (parsed === null) {
    return <span className={cn("tabular-nums", className)}>{text}</span>
  }

  const displayText = parsed.format(display)
  const settled = display === parsed.value || displayText === text
  return (
    <span className={cn("tabular-nums", className)}>
      {settled ? (
        text
      ) : (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">{displayText}</span>
        </>
      )}
    </span>
  )
}

export { AnimatedNumber, AnimatedNumberText }
export type { AnimatedNumberProps, AnimatedNumberTextProps }
