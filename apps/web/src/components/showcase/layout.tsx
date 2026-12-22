import type { MouseEvent, ReactNode } from "react"

import { cn } from "@acme/ui/lib/utils"
import { Link } from "@tanstack/react-router"
import { ChevronDownIcon } from "lucide-react"

import type { ShowcaseComponent, ShowcaseComponentId } from "@/components/showcase/catalog"

import { showcaseComponents } from "@/components/showcase/catalog"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinkBaseClassName =
  "rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
const navLinkClassNames = {
  sidebar: cn(navLinkBaseClassName, "py-1"),
  mobile: cn(navLinkBaseClassName, "inline-flex min-h-11 items-center"),
} as const

const closeMobileNav = (event: MouseEvent<HTMLAnchorElement>) => {
  event.currentTarget.closest("details")?.removeAttribute("open")
}

type ComponentLinksProps = {
  activeId?: ShowcaseComponentId
  variant: keyof typeof navLinkClassNames
  onNavigate?: (event: MouseEvent<HTMLAnchorElement>) => void
}

const ComponentLinks = ({ activeId, variant, onNavigate }: ComponentLinksProps) => (
  <>
    {showcaseComponents.map(({ id, label }) => {
      const active = activeId === id
      return (
        <Link
          key={id}
          to="/components/$component"
          params={{ component: id }}
          aria-current={active ? "page" : undefined}
          className={cn(navLinkClassNames[variant], active && "font-medium text-foreground")}
          onClick={onNavigate}
        >
          {label}
        </Link>
      )
    })}
  </>
)

type ShowcaseLayoutProps = {
  active?: ShowcaseComponent
  children: ReactNode
}

const ShowcaseLayout = ({ active, children }: ShowcaseLayoutProps) => (
  <div className="min-h-svh bg-background text-foreground">
    <a
      href="#showcase-main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:ring-2 focus:ring-ring focus:outline-none"
    >
      Skip to components
    </a>
    <header className="sticky top-0 z-20 border-b bg-background/95">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-6">
        <Link
          to="/"
          className="rounded-sm text-sm font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Acme
        </Link>
        <span aria-hidden="true" className="text-muted-foreground">
          /
        </span>
        <Link
          to="/components"
          className="rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Components
        </Link>
        {active ? (
          <>
            <span aria-hidden="true" className="hidden text-muted-foreground sm:inline">
              /
            </span>
            <span className="hidden min-w-0 truncate text-sm text-muted-foreground sm:inline">
              {active.label}
            </span>
          </>
        ) : null}
        <span className="ms-auto shrink-0 text-xs text-muted-foreground tabular-nums">
          {showcaseComponents.length} components
        </span>
        <ThemeToggle />
      </div>
    </header>
    <details className="sticky top-14 z-10 border-b bg-background/95 lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
        Components
        <ChevronDownIcon className="size-4 text-muted-foreground" aria-hidden="true" />
      </summary>
      <nav aria-label="Components" className="grid grid-cols-2 gap-x-4 border-t px-6 py-3">
        <ComponentLinks activeId={active?.id} variant="mobile" onNavigate={closeMobileNav} />
      </nav>
    </details>
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-10 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-14 lg:py-14">
      <aside className="hidden lg:block">
        <nav
          aria-label="Components"
          className="sticky top-24 flex max-h-[calc(100svh-7rem)] flex-col overflow-y-auto pr-2"
        >
          <p className="mb-2 text-xs leading-4 font-medium text-muted-foreground">Components</p>
          <ComponentLinks activeId={active?.id} variant="sidebar" />
        </nav>
      </aside>
      <main id="showcase-main" className="flex min-w-0 flex-col gap-10">
        {children}
      </main>
    </div>
  </div>
)

export { ShowcaseLayout }
