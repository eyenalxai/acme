import { buttonVariants } from "@acme/ui/components/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@acme/ui/components/tooltip"
import { InfoIcon, LinkIcon } from "lucide-react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const tooltipSides = [
  { side: "top", label: "Top tip", content: "Opens from the top" },
  { side: "right", label: "Right tip", content: "Opens from the right" },
  { side: "bottom", label: "Bottom tip", content: "Opens from the bottom" },
  { side: "left", label: "Left tip", content: "Opens from the left" },
] as const

const TooltipSection = () => (
  <ShowcaseSection
    id="tooltip"
    title="Tooltip"
    module="components/tooltip.tsx"
    description="A short label or hint on hover and keyboard focus. It needs no provider."
  >
    <Demo label="Sides">
      {tooltipSides.map(({ side, label, content }) => (
        <Tooltip key={side} toggleable>
          <TooltipTrigger className={buttonVariants({ variant: "outline" })}>
            {label}
          </TooltipTrigger>
          <TooltipContent side={side}>{content}</TooltipContent>
        </Tooltip>
      ))}
    </Demo>
    <Demo label="Icon triggers">
      <Tooltip toggleable>
        <TooltipTrigger
          className={buttonVariants({ variant: "outline", size: "icon" })}
          aria-label="Copy share link"
        >
          <LinkIcon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>Copy a link to this note</TooltipContent>
      </Tooltip>
      <Tooltip toggleable>
        <TooltipTrigger
          className={buttonVariants({ variant: "ghost", size: "icon" })}
          aria-label="About sharing"
        >
          <InfoIcon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>Anyone with the link can view this note.</TooltipContent>
      </Tooltip>
    </Demo>
  </ShowcaseSection>
)

export { TooltipSection }
