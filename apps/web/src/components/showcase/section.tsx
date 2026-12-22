import type { ReactNode } from "react"

import { cn } from "@acme/ui/lib/utils"

type ShowcaseSectionProps = {
  id: string
  title: string
  module: string
  description: string
  children: ReactNode
}

const ShowcaseSection = ({ id, title, module, description, children }: ShowcaseSectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="scroll-mt-28 border-t border-border/70 pt-10 first:border-t-0 first:pt-0"
  >
    <header className="flex max-w-prose flex-col gap-2">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 id={`${id}-title`} className="text-xl font-semibold tracking-tight">
          {title}
        </h2>
        <code className="font-mono text-xs text-muted-foreground">{module}</code>
      </div>
      <p className="text-sm leading-normal text-pretty text-muted-foreground">{description}</p>
    </header>
    <div className="mt-6 flex flex-col gap-8">{children}</div>
  </section>
)

type DemoProps = {
  label: string
  className?: string
  children: ReactNode
}

const Demo = ({ label, className, children }: DemoProps) => (
  <div className="flex min-w-0 flex-col gap-3">
    <h3 className="text-xs leading-4 font-medium text-muted-foreground">{label}</h3>
    <div className={cn("flex min-w-0 flex-wrap items-center gap-3", className)}>{children}</div>
  </div>
)

export { Demo, ShowcaseSection }
