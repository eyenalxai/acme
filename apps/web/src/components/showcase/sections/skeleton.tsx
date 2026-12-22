import { Button } from "@acme/ui/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@acme/ui/components/card"
import { Skeleton } from "@acme/ui/components/skeleton"
import { RotateCwIcon } from "lucide-react"
import { useEffect, useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const reloadDelayMs = 900

const LoadingCard = () => (
  <div className="w-full max-w-sm rounded-xl bg-card p-4 text-card-foreground ring-1 ring-foreground/10">
    <div className="flex items-center gap-3">
      <Skeleton className="size-9 shrink-0 rounded-full" aria-hidden="true" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-3 w-24" aria-hidden="true" />
        <Skeleton className="h-3 w-16" aria-hidden="true" />
      </div>
    </div>
    <div className="mt-4 flex flex-col gap-2">
      <Skeleton className="h-3 w-full" aria-hidden="true" />
      <Skeleton className="h-3 w-4/5" aria-hidden="true" />
    </div>
  </div>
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
        className="flex w-full flex-col gap-2"
      >
        <span className="text-xs leading-normal text-muted-foreground">
          {loading ? "Loading note preview…" : "Note preview ready"}
        </span>
        {loading ? <LoadingCard /> : <LoadedCard />}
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
