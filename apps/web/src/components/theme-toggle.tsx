import { MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/zujian/button"
import { applyTheme, getDocumentTheme } from "@/lib/theme"

const handleToggle = (): void => {
  applyTheme(getDocumentTheme() === "dark" ? "light" : "dark")
}

const ThemeToggle = () => (
  <Button
    type="button"
    variant="ghost"
    size="icon-sm"
    aria-label="Toggle color theme"
    title="Toggle color theme"
    onClick={handleToggle}
  >
    <MoonIcon className="dark:hidden" />
    <SunIcon className="hidden dark:block" />
  </Button>
)

export { ThemeToggle }
