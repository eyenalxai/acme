import { AutoSize } from "@acme/ui/components/auto-size"
import { buttonVariants } from "@acme/ui/components/button"
import { Collapsible, CollapsiblePanel } from "@acme/ui/components/collapsible"
import { Swap } from "@acme/ui/components/swap"
import { Tooltip, TooltipContent, TooltipTrigger } from "@acme/ui/components/tooltip"
import { InfoIcon, LinkIcon } from "lucide-react"
import { useState } from "react"

import { copyText } from "@/components/showcase/clipboard"
import { Demo, ShowcaseSection } from "@/components/showcase/section"

const tooltipSides = [
  { side: "top", label: "Top tip", content: "Opens from the top" },
  { side: "right", label: "Right tip", content: "Opens from the right" },
  { side: "bottom", label: "Bottom tip", content: "Opens from the bottom" },
  { side: "left", label: "Left tip", content: "Opens from the left" },
] as const

const shareLink = "https://acme.example/notes/weekly-review"

type CopyState = "idle" | "copied" | "unavailable"

const TooltipSection = () => {
  const [lastSide, setLastSide] = useState<(typeof tooltipSides)[number]["side"] | null>(null)
  const [copyState, setCopyState] = useState<CopyState>("idle")
  const [sharingInfoOpen, setSharingInfoOpen] = useState(false)

  const copyShareLink = async () => {
    const copied = await copyText(shareLink)
    setCopyState(copied ? "copied" : "unavailable")
  }

  return (
    <ShowcaseSection
      id="tooltip"
      title="Tooltip"
      module="components/tooltip.tsx"
      description="A short label or hint on hover and keyboard focus. It needs no provider."
    >
      <Demo label="Sides">
        {tooltipSides.map(({ side, label, content }) => (
          <Tooltip key={side} toggleable>
            <TooltipTrigger
              className={buttonVariants({ variant: "outline" })}
              onClick={() => {
                setLastSide(side)
              }}
            >
              {label}
            </TooltipTrigger>
            <TooltipContent side={side}>{content}</TooltipContent>
          </Tooltip>
        ))}
        <output className="text-sm leading-normal text-muted-foreground" aria-live="polite">
          Last used side: <Swap swapKey={lastSide ?? "none"}>{lastSide ?? "none"}</Swap>
        </output>
      </Demo>
      <Demo label="Icon triggers" className="items-start">
        <div className="flex w-full flex-col">
          <div className="flex flex-wrap items-center gap-3">
            <Tooltip toggleable>
              <TooltipTrigger
                className={buttonVariants({ variant: "outline", size: "icon" })}
                aria-label="Copy share link"
                onClick={() => {
                  void copyShareLink()
                }}
              >
                <LinkIcon aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>Copy a link to this note</TooltipContent>
            </Tooltip>
            <Tooltip toggleable>
              <TooltipTrigger
                className={buttonVariants({ variant: "ghost", size: "icon" })}
                aria-label="About sharing"
                aria-expanded={sharingInfoOpen}
                aria-controls={sharingInfoOpen ? "showcase-sharing-info" : undefined}
                onClick={() => {
                  setSharingInfoOpen((open) => !open)
                }}
              >
                <InfoIcon aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>Anyone with the link can view this note.</TooltipContent>
            </Tooltip>
            <AutoSize className="min-w-0">
              <output
                className="block text-sm leading-normal text-muted-foreground"
                aria-live="polite"
              >
                <Swap swapKey={copyState} block>
                  {copyState === "copied"
                    ? "Link copied"
                    : copyState === "unavailable"
                      ? `Could not copy automatically. Copy this link: ${shareLink}`
                      : "Share link ready"}
                </Swap>
              </output>
            </AutoSize>
          </div>
          <Collapsible open={sharingInfoOpen}>
            <CollapsiblePanel>
              <div className="pt-3">
                <div
                  id="showcase-sharing-info"
                  className="w-full max-w-md rounded-lg border bg-card p-3 text-sm leading-normal text-card-foreground"
                >
                  <p className="font-medium">Link sharing</p>
                  <p className="text-muted-foreground">
                    Anyone with the link can view this note. Turn sharing off from the note menu to
                    revoke access.
                  </p>
                </div>
              </div>
            </CollapsiblePanel>
          </Collapsible>
        </div>
      </Demo>
    </ShowcaseSection>
  )
}

export { TooltipSection }
