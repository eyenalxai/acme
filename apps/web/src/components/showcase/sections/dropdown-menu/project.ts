type Density = "comfortable" | "compact" | "spacious"
type Location = "Archive" | "Inbox"

type Project = {
  id: number
  name: string
  location: Location
  density: Density
  showSidebar: boolean
  showStatusBar: boolean
  open: boolean
}

const densityPadding: Record<Density, string> = {
  compact: "p-2",
  comfortable: "p-3",
  spacious: "p-5",
}

const densityLabel: Record<Density, string> = {
  compact: "Compact",
  comfortable: "Comfortable",
  spacious: "Spacious",
}

const initialProjects: Project[] = [
  {
    id: 1,
    name: "Acme Notes",
    location: "Inbox",
    density: "comfortable",
    showSidebar: true,
    showStatusBar: false,
    open: false,
  },
  {
    id: 2,
    name: "Launch plan",
    location: "Archive",
    density: "compact",
    showSidebar: false,
    showStatusBar: true,
    open: false,
  },
]

const isDensity = (value: string): value is Density =>
  value === "compact" || value === "comfortable" || value === "spacious"

export { densityLabel, densityPadding, initialProjects, isDensity }
export type { Density, Location, Project }
