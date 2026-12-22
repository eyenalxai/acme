import { SidebarMenu, SidebarMenuItem, SidebarMenuSkeleton } from "@acme/ui/components/sidebar"
import { useSyncExternalStore } from "react"

const subscribe = () => () => true
const getClientSnapshot = () => true
const getServerSnapshot = () => false

const LoadingMenuDemo = () => {
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot)

  if (!mounted) {
    return <div className="h-12 w-56" aria-hidden="true" />
  }

  return (
    <SidebarMenu className="w-56 rounded-lg bg-sidebar p-2 text-sidebar-foreground ring-1 ring-sidebar-border">
      <SidebarMenuItem>
        <SidebarMenuSkeleton showIcon />
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

export { LoadingMenuDemo }
