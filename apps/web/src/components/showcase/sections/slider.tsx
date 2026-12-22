import { AnimatedNumber } from "@acme/ui/components/animated-number"
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@acme/ui/components/slider"
import { Swap } from "@acme/ui/components/swap"
import { Volume1Icon, Volume2Icon, VolumeXIcon } from "lucide-react"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const volumeBars = [
  { id: "bar-1", height: "h-2" },
  { id: "bar-2", height: "h-4" },
  { id: "bar-3", height: "h-3" },
  { id: "bar-4", height: "h-5" },
  { id: "bar-5", height: "h-7" },
  { id: "bar-6", height: "h-4" },
  { id: "bar-7", height: "h-6" },
  { id: "bar-8", height: "h-3" },
]

const volumeStep = 100 / volumeBars.length

const VolumeIcon = ({ volume }: { volume: number }) => {
  const state = volume === 0 ? "muted" : volume < 50 ? "low" : "high"

  return (
    <span
      aria-hidden="true"
      className="inline-flex size-4 shrink-0 items-center justify-center [&_svg]:size-4"
    >
      <Swap swapKey={state}>
        {state === "muted" ? <VolumeXIcon /> : state === "low" ? <Volume1Icon /> : <Volume2Icon />}
      </Swap>
    </span>
  )
}

const SliderSection = () => {
  const [volume, setVolume] = useState(60)

  return (
    <ShowcaseSection
      id="slider"
      title="Slider"
      module="components/slider.tsx"
      description="A value along a range, adjusted by drag or arrow keys, with live feedback."
    >
      <Demo label="Volume" className="items-start">
        <div className="flex w-full max-w-xl flex-col gap-4 rounded-xl bg-card p-4 text-card-foreground ring-1 ring-foreground/10">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm leading-snug font-medium">Output volume</span>
            <span className="flex items-center gap-1.5 text-sm leading-normal text-muted-foreground tabular-nums">
              <VolumeIcon volume={volume} />
              <AnimatedNumber
                value={volume}
                duration={180}
                format={(value) => `${Math.round(value)}%`}
              />
            </span>
          </div>
          <Slider
            defaultValue={60}
            onValueChange={(value) => {
              setVolume(value)
            }}
            min={0}
            max={100}
            format={{ style: "unit", unit: "percent" }}
          >
            <SliderControl>
              <SliderTrack>
                <SliderIndicator />
                <SliderThumb aria-label="Output volume" />
              </SliderTrack>
            </SliderControl>
          </Slider>
          <div className="flex h-8 items-end gap-1" aria-hidden="true">
            {volumeBars.map((bar, index) => (
              <span
                key={bar.id}
                className={
                  index * volumeStep < volume
                    ? `w-1.5 flex-1 rounded-sm bg-primary transition-colors duration-200 ease-out ${bar.height}`
                    : `w-1.5 flex-1 rounded-sm bg-muted transition-colors duration-200 ease-out ${bar.height}`
                }
              />
            ))}
          </div>
          <p className="text-xs leading-normal text-muted-foreground">
            Drag the thumb or focus it and use the arrow keys.
          </p>
        </div>
      </Demo>
      <Demo label="Disabled" className="items-start">
        <Slider defaultValue={35} disabled className="w-full max-w-sm">
          <SliderControl>
            <SliderTrack>
              <SliderIndicator />
              <SliderThumb aria-label="Disabled volume" />
            </SliderTrack>
          </SliderControl>
        </Slider>
      </Demo>
    </ShowcaseSection>
  )
}

export { SliderSection }
