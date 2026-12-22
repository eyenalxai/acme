import { createIsomorphicFn } from "@tanstack/react-start"

import { readCookieHeaderOnServer } from "@/server/theme-cookie.server"

type Theme = "light" | "dark"

const THEME_COOKIE = "theme"
const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365
const THEME_COOKIE_PREFIX = `${THEME_COOKIE}=`

const isTheme = (value: string | undefined): value is Theme => value === "light" || value === "dark"

const themeFromCookie = (cookie: string | null): Theme => {
  const entry = (cookie ?? "")
    .trim()
    .split(/;\s*/u)
    .find((part) => part.startsWith(THEME_COOKIE_PREFIX))
  const value = entry?.slice(THEME_COOKIE_PREFIX.length)

  return isTheme(value) ? value : "light"
}

const serializeThemeCookie = (theme: Theme): string =>
  `${THEME_COOKIE}=${theme}; path=/; max-age=${THEME_COOKIE_MAX_AGE}; SameSite=Lax`

const readInitialTheme = createIsomorphicFn()
  .client((): Theme => themeFromCookie(document.cookie))
  .server((): Theme => themeFromCookie(readCookieHeaderOnServer()))

const themeInitScript = `(() => {
  try {
    const match = document.cookie.match(/(?:^|;\\s*)theme=(light|dark)(?:;|$)/)
    const theme = match
      ? match[1]
      : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
    document.documentElement.dataset.theme = theme
  } catch (error) {
    console.error("Theme initialization failed", error)
    document.documentElement.dataset.theme = "light"
  }
})()`

const getDocumentTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light"

const applyTheme = (theme: Theme): void => {
  const root = document.documentElement
  root.classList.add("no-transitions")
  root.dataset.theme = theme
  // oxlint-disable-next-line unicorn/no-document-cookie -- The theme cookie must be readable by the server and prepaint script, and the Cookie Store API is not broadly available.
  document.cookie = serializeThemeCookie(theme)

  const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (themeColorMeta !== null) {
    themeColorMeta.content = getComputedStyle(root).getPropertyValue("--background").trim()
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.classList.remove("no-transitions")
    })
  })
}

export { applyTheme, getDocumentTheme, readInitialTheme, themeInitScript }
export type { Theme }
