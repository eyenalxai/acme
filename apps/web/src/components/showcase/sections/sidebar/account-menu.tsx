import { Avatar, AvatarFallback } from "@acme/ui/components/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@acme/ui/components/dropdown-menu"
import { SidebarMenuButton } from "@acme/ui/components/sidebar"
import { SettingsIcon, UserIcon } from "lucide-react"

const UserIdentity = () => (
  <>
    <Avatar>
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
    <div className="grid min-w-0 flex-1 text-left text-sm leading-tight">
      <span className="truncate font-medium">Ada Lovelace</span>
      <span className="truncate text-xs text-muted-foreground">ada@example.com</span>
    </div>
  </>
)

const AccountMenu = ({
  onProfile,
  onPreferences,
  onSignOut,
}: {
  onProfile: () => void
  onPreferences: () => void
  onSignOut: () => void
}) => (
  <DropdownMenu>
    <DropdownMenuTrigger render={<SidebarMenuButton size="lg" aria-label="Account menu" />}>
      <UserIdentity />
    </DropdownMenuTrigger>
    <DropdownMenuContent side="top" align="start" className="min-w-56">
      <DropdownMenuGroup>
        <DropdownMenuItem value="profile" onSelect={onProfile}>
          <UserIcon aria-hidden="true" />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem value="preferences" onSelect={onPreferences}>
          <SettingsIcon aria-hidden="true" />
          Preferences
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuItem value="sign-out" destructive onSelect={onSignOut}>
        Sign out
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
)

export { AccountMenu }
