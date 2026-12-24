import type { QueryClient } from "@tanstack/react-query"
import type { ErrorComponentProps } from "@tanstack/react-router"
import type { ReactNode } from "react"

import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  getRouteApi,
} from "@tanstack/react-router"

import type { Theme } from "@/lib/theme"

import { ErrorSurface } from "@/components/error-surface"
import { NotFoundSurface } from "@/components/not-found-surface"
import { Toaster } from "@/components/toaster"
import { Spinner } from "@/components/ui/zujian/spinner"
import { themeInitScript } from "@/lib/theme"
import appCss from "@/styles/app.css?url"

type RouterContext = {
  queryClient: QueryClient
  theme: Theme
}

const rootRoute = getRouteApi("__root__")

const RootPendingComponent = () => (
  <div className="flex min-h-[60svh] items-center justify-center">
    <Spinner className="size-5" />
  </div>
)

const RootDocument = ({ children, theme }: { children: ReactNode; theme: Theme }) => (
  <html lang="en" data-theme={theme} suppressHydrationWarning>
    <head>
      <HeadContent />
    </head>
    <body className="min-h-svh antialiased">
      {children}
      <Toaster />
      <Scripts />
    </body>
  </html>
)

const RootComponent = () => {
  const { theme } = rootRoute.useRouteContext()

  return (
    <RootDocument theme={theme}>
      <Outlet />
    </RootDocument>
  )
}

const RootErrorComponent = ({ error, reset }: ErrorComponentProps) => {
  const { theme } = rootRoute.useRouteContext()

  return (
    <RootDocument theme={theme}>
      <ErrorSurface error={error} reset={reset} />
    </RootDocument>
  )
}

const Route = createRootRouteWithContext<RouterContext>()({
  head: () => {
    return {
      meta: [
        { charSet: "utf8" },
        {
          name: "viewport",
          content:
            "width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content",
        },
      ],
      links: [{ rel: "stylesheet", href: appCss }],
      scripts: [{ children: themeInitScript }],
    }
  },
  component: RootComponent,
  pendingComponent: RootPendingComponent,
  errorComponent: RootErrorComponent,
  notFoundComponent: NotFoundSurface,
})

export { Route }
