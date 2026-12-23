import { Button } from "@acme/ui/components/button"
import { Separator } from "@acme/ui/components/separator"
import {
  MOTION_EASE,
  onAnimationFinish,
  prefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "@acme/ui/lib/motion"
import { cn } from "@acme/ui/lib/utils"
import { Columns2Icon, Rows2Icon } from "lucide-react"
import { useRef, useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const layouts = [
  { icon: Columns2Icon, label: "Side by side", value: "row" },
  { icon: Rows2Icon, label: "Stacked", value: "col" },
] as const

type Layout = (typeof layouts)[number]["value"]

const DURATION = 220
const REST_OFFSET = 4

type LayerState = {
  opacity: number
  y: number
}

type TransitionStart = {
  target: Layout
  height: number
  layers: Record<Layout, LayerState>
}

const restY = (layout: Layout, active: boolean) =>
  active ? 0 : layout === "row" ? -REST_OFFSET : REST_OFFSET

const translateYOf = (computed: CSSStyleDeclaration) => {
  if (computed.transform === "none" || computed.transform === "") {
    return 0
  }
  return new DOMMatrixReadOnly(computed.transform).m42
}

const readLayerState = (layer: HTMLElement): LayerState => {
  const computed = getComputedStyle(layer)
  return {
    opacity: Number(computed.opacity),
    y: translateYOf(computed),
  }
}

const cancelAnimations = (animations: Animation[]) => {
  for (const animation of animations) {
    animation.cancel()
  }
}

const layerClassName = (layer: Layout, active: boolean) =>
  cn(
    "flex min-h-28 w-full transition-none",
    layer === "row" ? "flex-row items-stretch" : "flex-col",
    active ? "relative opacity-100" : "pointer-events-none absolute inset-x-0 top-0 opacity-0",
  )

const Cards = ({ orientation }: { orientation: "horizontal" | "vertical" }) => (
  <>
    <div className="flex-1 p-4">
      <p className="text-sm leading-snug font-medium">Draft</p>
      <p className="mt-1 text-sm leading-normal text-muted-foreground">Notes waiting for review.</p>
    </div>
    <Separator orientation={orientation} />
    <div className="flex-1 p-4">
      <p className="text-sm leading-snug font-medium">Published</p>
      <p className="mt-1 text-sm leading-normal text-muted-foreground">Notes everyone can read.</p>
    </div>
  </>
)

const SeparatorSection = () => {
  const [layout, setLayout] = useState<Layout>("row")
  const layoutRef = useRef<Layout>("row")
  const frameRef = useRef<HTMLDivElement | null>(null)
  const layersRef = useRef<Record<Layout, HTMLDivElement | null>>({ row: null, col: null })
  const animationsRef = useRef<Animation[]>([])
  const pendingStartRef = useRef<TransitionStart | null>(null)

  useIsomorphicLayoutEffect(() => {
    const start = pendingStartRef.current
    const frame = frameRef.current
    const row = layersRef.current.row
    const col = layersRef.current.col
    const animations: Animation[] = []

    if (
      start !== null &&
      start.target === layout &&
      frame !== null &&
      row !== null &&
      col !== null
    ) {
      pendingStartRef.current = null

      const targetHeight = frame.getBoundingClientRect().height
      const layerElements: Record<Layout, HTMLDivElement> = { row, col }

      for (const { value } of layouts) {
        const layer = layerElements[value]
        const active = value === layout
        const from = start.layers[value]
        const toOpacity = active ? 1 : 0
        const toY = restY(value, active)
        if (Math.abs(from.opacity - toOpacity) < 0.0001 && Math.abs(from.y - toY) < 0.0001) {
          continue
        }
        animations.push(
          layer.animate(
            [
              { opacity: from.opacity, transform: `translateY(${from.y}px)` },
              { opacity: toOpacity, transform: `translateY(${toY}px)` },
            ],
            { duration: DURATION, easing: MOTION_EASE },
          ),
        )
      }

      if (Math.abs(start.height - targetHeight) > 0.01) {
        animations.push(
          frame.animate(
            // oxlint-disable-next-line react-doctor/no-layout-property-animation -- Approved spec requires tweening the frame height while the divider stays 1 CSS px.
            [{ height: `${start.height}px` }, { height: `${targetHeight}px` }],
            { duration: DURATION, easing: MOTION_EASE },
          ),
        )
      }

      animationsRef.current = animations
      for (const animation of animations) {
        onAnimationFinish(animation, () => {
          animationsRef.current = animationsRef.current.filter((item) => item !== animation)
        })
      }
    }

    return () => {
      cancelAnimations(animations)
      if (animationsRef.current === animations) {
        animationsRef.current = []
      }
    }
  }, [layout])

  const changeLayout = (next: Layout) => {
    if (next === layoutRef.current) {
      return
    }

    const frame = frameRef.current
    const row = layersRef.current.row
    const col = layersRef.current.col

    if (
      frame === null ||
      row === null ||
      col === null ||
      prefersReducedMotion() ||
      typeof frame.animate !== "function" ||
      typeof row.animate !== "function" ||
      typeof col.animate !== "function"
    ) {
      cancelAnimations(animationsRef.current)
      animationsRef.current = []
      pendingStartRef.current = null
      layoutRef.current = next
      setLayout(next)
      return
    }

    const start: TransitionStart = {
      target: next,
      height: frame.getBoundingClientRect().height,
      layers: {
        row: readLayerState(row),
        col: readLayerState(col),
      },
    }

    cancelAnimations(animationsRef.current)
    animationsRef.current = []
    pendingStartRef.current = start
    layoutRef.current = next
    setLayout(next)
  }

  return (
    <ShowcaseSection
      id="separator"
      title="Separator"
      module="components/separator.tsx"
      description="A divider between groups of content that switches between a vertical split and a horizontal stack."
    >
      <Demo label="Split layout" className="items-start">
        <div className="flex w-full max-w-xl flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {layouts.map(({ icon: Icon, label, value }) => (
              <Button
                key={value}
                size="xs"
                variant={layout === value ? "secondary" : "outline"}
                aria-pressed={layout === value}
                onClick={() => {
                  changeLayout(value)
                }}
              >
                <Icon data-icon="inline-start" aria-hidden="true" />
                {label}
              </Button>
            ))}
          </div>
          <div
            ref={frameRef}
            className="relative min-h-28 w-full overflow-hidden rounded-lg bg-card text-card-foreground ring-1 ring-foreground/10 transition-none"
          >
            {layouts.map(({ value }) => {
              const active = layout === value
              return (
                <div
                  key={value}
                  ref={(node) => {
                    layersRef.current[value] = node
                  }}
                  data-layer={value}
                  aria-hidden={!active}
                  inert={!active}
                  style={active ? undefined : { transform: `translateY(${restY(value, false)}px)` }}
                  className={layerClassName(value, active)}
                >
                  <Cards orientation={value === "row" ? "vertical" : "horizontal"} />
                </div>
              )
            })}
          </div>
        </div>
      </Demo>
    </ShowcaseSection>
  )
}

export { SeparatorSection }
