import type { MouseEvent } from "react"

import { ChevronDownIcon } from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"

import { AlertSection } from "./sections/alert"
import { AvatarSection } from "./sections/avatar"
import { BadgeSection } from "./sections/badge"
import { ButtonSection } from "./sections/button"
import { CardSection } from "./sections/card"
import { CheckboxSection } from "./sections/checkbox"
import { DialogSection } from "./sections/dialog"
import { DropdownMenuSection } from "./sections/dropdown-menu"
import { EmptySection } from "./sections/empty"
import { InputSection } from "./sections/input"
import { ItemSection } from "./sections/item"
import { ProgressSection } from "./sections/progress"
import { SelectSection } from "./sections/select"
import { SeparatorSection } from "./sections/separator"
import { SheetSection } from "./sections/sheet"
import { SidebarSection } from "./sections/sidebar"
import { SkeletonSection } from "./sections/skeleton"
import { SliderSection } from "./sections/slider"
import { SpinnerSection } from "./sections/spinner"
import { SwitchSection } from "./sections/switch"
import { TabsSection } from "./sections/tabs"
import { TextareaSection } from "./sections/textarea"
import { ToastSection } from "./sections/toast"
import { TooltipSection } from "./sections/tooltip"

const showcaseSections = [
  { id: "alert", label: "Alert", Section: AlertSection },
  { id: "avatar", label: "Avatar", Section: AvatarSection },
  { id: "badge", label: "Badge", Section: BadgeSection },
  { id: "button", label: "Button", Section: ButtonSection },
  { id: "card", label: "Card", Section: CardSection },
  { id: "checkbox", label: "Checkbox", Section: CheckboxSection },
  { id: "dialog", label: "Dialog", Section: DialogSection },
  { id: "dropdown-menu", label: "Dropdown menu", Section: DropdownMenuSection },
  { id: "empty", label: "Empty", Section: EmptySection },
  { id: "input", label: "Input", Section: InputSection },
  { id: "item", label: "Item", Section: ItemSection },
  { id: "progress", label: "Progress", Section: ProgressSection },
  { id: "select", label: "Select", Section: SelectSection },
  { id: "separator", label: "Separator", Section: SeparatorSection },
  { id: "sheet", label: "Sheet", Section: SheetSection },
  { id: "sidebar", label: "Sidebar", Section: SidebarSection },
  { id: "skeleton", label: "Skeleton", Section: SkeletonSection },
  { id: "slider", label: "Slider", Section: SliderSection },
  { id: "spinner", label: "Spinner", Section: SpinnerSection },
  { id: "switch", label: "Switch", Section: SwitchSection },
  { id: "tabs", label: "Tabs", Section: TabsSection },
  { id: "textarea", label: "Textarea", Section: TextareaSection },
  { id: "toast", label: "Toast", Section: ToastSection },
  { id: "tooltip", label: "Tooltip", Section: TooltipSection },
] as const

const navLinkClassName =
  "rounded-sm py-1 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
const mobileNavLinkClassName =
  "inline-flex min-h-11 items-center rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

const closeMobileIndex = (event: MouseEvent<HTMLAnchorElement>) => {
  event.currentTarget.closest("details")?.removeAttribute("open")
}

type SectionLinksProps = {
  linkClassName: string
  onNavigate?: (event: MouseEvent<HTMLAnchorElement>) => void
}

const SectionLinks = ({ linkClassName, onNavigate }: SectionLinksProps) => (
  <>
    {showcaseSections.map(({ id, label }) => (
      <a key={id} href={`#${id}`} className={linkClassName} onClick={onNavigate}>
        {label}
      </a>
    ))}
  </>
)

const ShowcasePage = () => (
  <div className="min-h-svh bg-background text-foreground">
    <a
      href="#showcase-main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:ring-2 focus:ring-ring focus:outline-none"
    >
      Skip to components
    </a>
    <header className="sticky top-0 z-20 border-b bg-background/95">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-6">
        <a
          href="/"
          className="rounded-sm text-sm font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Acme
        </a>
        <span aria-hidden="true" className="text-muted-foreground">
          /
        </span>
        <span className="text-sm text-muted-foreground">Components</span>
        <span className="ms-auto text-xs text-muted-foreground tabular-nums">
          {showcaseSections.length} components
        </span>
        <ThemeToggle />
      </div>
    </header>
    <details className="sticky top-14 z-10 border-b bg-background/95 lg:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
        Sections
        <ChevronDownIcon className="size-4 text-muted-foreground" aria-hidden="true" />
      </summary>
      <nav aria-label="Component sections" className="grid grid-cols-2 gap-x-4 border-t px-6 py-3">
        <SectionLinks linkClassName={mobileNavLinkClassName} onNavigate={closeMobileIndex} />
      </nav>
    </details>
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-10 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-14 lg:py-14">
      <aside className="hidden lg:block">
        <nav
          aria-label="Component sections"
          className="sticky top-24 flex max-h-[calc(100svh-7rem)] flex-col overflow-y-auto pr-2"
        >
          <p className="mb-2 text-xs leading-4 font-medium text-muted-foreground">On this page</p>
          <SectionLinks linkClassName={navLinkClassName} />
        </nav>
      </aside>
      <main id="showcase-main" className="flex min-w-0 flex-col gap-10">
        <div className="flex max-w-prose flex-col gap-3">
          <h1 className="text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
            Components
          </h1>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground">
            Every component in the Acme UI kit, rendered from the same package the app uses.
            Everything here is live: change settings, open surfaces, edit notes and watch the state
            stick.
          </p>
        </div>
        {showcaseSections.map(({ id, Section }) => (
          <Section key={id} />
        ))}
      </main>
    </div>
  </div>
)

export { ShowcasePage }
