import { AnimatedNumber } from "@acme/ui/components/animated-number"
import { AutoSize } from "@acme/ui/components/auto-size"
import { Button } from "@acme/ui/components/button"
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@acme/ui/components/progress"
import { Swap } from "@acme/ui/components/swap"
import { useEffect, useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const ProgressSection = () => {
  const [progress, setProgress] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!running) {
        return
      }
      const next = Math.min(100, progress + 12.5)
      setProgress(next)
      if (next >= 100) {
        setRunning(false)
      }
    }, 250)

    return () => {
      window.clearTimeout(timer)
    }
  }, [progress, running])

  const start = () => {
    if (progress >= 100) {
      setProgress(0)
    }
    setRunning(true)
  }

  const reset = () => {
    setRunning(false)
    setProgress(0)
  }

  return (
    <ShowcaseSection
      id="progress"
      title="Progress"
      module="components/progress.tsx"
      description="A determinate bar for a task that reports how much is left, with a simulated upload."
    >
      <Demo label="Simulated upload" className="items-start">
        <div className="flex w-full max-w-xl flex-col gap-4">
          <Progress value={progress} className="rounded-lg bg-card p-4 ring-1 ring-foreground/10">
            <div className="flex items-center justify-between gap-3">
              <ProgressLabel>Uploading workspace archive</ProgressLabel>
              <ProgressValue />
            </div>
            <ProgressTrack>
              <ProgressIndicator />
            </ProgressTrack>
          </Progress>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" disabled={running} onClick={start}>
              <AutoSize
                animateWidth
                animateHeight={false}
                className="inline-flex shrink-0 items-center"
                innerClassName="inline-flex items-center"
              >
                <Swap swapKey={progress >= 100 ? "again" : "start"}>
                  {progress >= 100 ? "Upload again" : "Start upload"}
                </Swap>
              </AutoSize>
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={progress === 0 && !running}
              onClick={reset}
            >
              Reset upload
            </Button>
            <output className="text-sm leading-normal text-muted-foreground" aria-live="polite">
              <AutoSize
                animateWidth
                animateHeight={false}
                className="inline-flex items-center"
                innerClassName="inline-flex items-center"
              >
                <Swap swapKey={running ? "running" : progress >= 100 ? "complete" : "ready"}>
                  {running ? (
                    <AnimatedNumber
                      value={Math.round(progress)}
                      duration={300}
                      format={(value) => `Uploading… ${Math.round(value)}%`}
                    />
                  ) : progress >= 100 ? (
                    "Upload complete"
                  ) : (
                    "Ready to upload"
                  )}
                </Swap>
              </AutoSize>
            </output>
          </div>
        </div>
      </Demo>
    </ShowcaseSection>
  )
}

export { ProgressSection }
