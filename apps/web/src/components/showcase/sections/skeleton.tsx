import { AutoSize } from "@acme/ui/components/auto-size"
import { Button } from "@acme/ui/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@acme/ui/components/card"
import { Skeleton } from "@acme/ui/components/skeleton"
import { Swap } from "@acme/ui/components/swap"
import { RotateCwIcon } from "lucide-react"
import { useEffect, useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const reloadDelayMs = 900

const LoadingCard = () => (
  <Card size="sm" className="w-full max-w-sm" aria-hidden="true">
    <CardHeader>
      <CardTitle className="flex h-[22px] items-center">
        <Skeleton className="h-4 w-28" />
      </CardTitle>
      <CardDescription className="flex h-[21px] items-center">
        <Skeleton className="h-3.5 w-20" />
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div className="flex h-5 items-center">
        <Skeleton className="h-3.5 w-full" />
      </div>
    </CardContent>
  </Card>
)

const LoadedCard = () => (
  <Card size="sm" className="w-full max-w-sm">
    <CardHeader>
      <CardTitle>
        <h3>Weekly review</h3>
      </CardTitle>
      <CardDescription>Saved just now</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground">Notes from this week are synced and ready to read.</p>
    </CardContent>
  </Card>
)

const ReloadablePreview = () => {
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (loading) {
        setLoading(false)
      }
    }, reloadDelayMs)

    return () => {
      clearTimeout(timeout)
    }
  }, [loading])

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-3">
      <Button
        variant="outline"
        size="sm"
        disabled={loading}
        onClick={() => {
          setLoading(true)
        }}
      >
        <RotateCwIcon aria-hidden="true" />
        Reload preview
      </Button>
      <output
        aria-live="polite"
        aria-busy={loading}
        aria-label="Reloadable note preview"
        className="flex w-full flex-col items-start gap-2"
      >
        <AutoSize
          animateWidth
          animateHeight={false}
          className="inline-flex items-center text-xs leading-normal text-muted-foreground"
          innerClassName="inline-flex items-center"
        >
          <Swap swapKey={loading ? "loading" : "ready"}>
            {loading ? "Loading note preview…" : "Note preview ready"}
          </Swap>
        </AutoSize>
        <AutoSize className="w-full">
          <Swap swapKey={loading ? "loading" : "ready"} block>
            {loading ? <LoadingCard /> : <LoadedCard />}
          </Swap>
        </AutoSize>
      </output>
    </div>
  )
}

const SkeletonSection = () => (
  <ShowcaseSection
    id="skeleton"
    title="Skeleton"
    module="components/skeleton.tsx"
    description="A placeholder that holds the layout while content loads."
  >
    <Demo label="Loading card">
      <output aria-label="Loading note preview" className="block w-full max-w-sm">
        <LoadingCard />
      </output>
    </Demo>
    <Demo label="Reload preview">
      <ReloadablePreview />
    </Demo>
  </ShowcaseSection>
)

export { SkeletonSection }
