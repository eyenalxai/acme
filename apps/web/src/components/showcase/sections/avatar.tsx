import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@acme/ui/components/avatar"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const portrait =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23d4d4d8'/%3E%3Ccircle cx='32' cy='24' r='12' fill='%2371717a'/%3E%3Cpath d='M10 64c2-14 10-22 22-22s20 8 22 22' fill='%2371717a'/%3E%3C/svg%3E"

const AvatarSection = () => (
  <ShowcaseSection
    id="avatar"
    title="Avatar"
    module="components/avatar.tsx"
    description="A profile image with initials behind it while the image loads or when it fails."
  >
    <Demo label="Sizes">
      <Avatar size="sm">
        <AvatarImage src={portrait} alt="" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src={portrait} alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src={portrait} alt="" />
        <AvatarFallback>HG</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>MK</AvatarFallback>
      </Avatar>
    </Demo>
    <Demo label="Badge and group">
      <Avatar>
        <AvatarImage src={portrait} alt="" />
        <AvatarFallback>AL</AvatarFallback>
        <AvatarBadge>
          <span className="sr-only">Online</span>
        </AvatarBadge>
      </Avatar>
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>HG</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>MK</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+2</AvatarGroupCount>
      </AvatarGroup>
    </Demo>
  </ShowcaseSection>
)

export { AvatarSection }
