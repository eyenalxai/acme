import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@acme/ui/components/avatar"
import { Swap } from "@acme/ui/components/swap"
import { useState } from "react"

import { Demo, ShowcaseSection } from "@/components/showcase/section"

const portrait =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23d4d4d8'/%3E%3Ccircle cx='32' cy='24' r='12' fill='%2371717a'/%3E%3Cpath d='M10 64c2-14 10-22 22-22s20 8 22 22' fill='%2371717a'/%3E%3C/svg%3E"

const presenceCycle = ["online", "away", "offline"] as const
type Presence = (typeof presenceCycle)[number]

const nextPresence: Record<Presence, Presence> = {
  online: "away",
  away: "offline",
  offline: "online",
}

const presenceMeta: Record<Presence, { label: string; badgeClassName: string }> = {
  online: { label: "Online", badgeClassName: "bg-success" },
  away: { label: "Away", badgeClassName: "bg-warning" },
  offline: { label: "Offline", badgeClassName: "bg-muted-foreground" },
}

const people = [
  { id: "ada", name: "Ada Lovelace", initials: "AL" },
  { id: "grace", name: "Grace Hopper", initials: "GH" },
] as const

type PersonId = (typeof people)[number]["id"]

const initialPresence: Record<PersonId, Presence> = {
  ada: "online",
  grace: "away",
}

const PresenceDemo = () => {
  const [presence, setPresence] = useState<Record<PersonId, Presence>>(initialPresence)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-5">
        {people.map((person) => {
          const status = presence[person.id]
          const meta = presenceMeta[status]

          return (
            <div key={person.id} className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label={`Change ${person.name} presence, currently ${meta.label.toLowerCase()}`}
                className="rounded-full transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                onClick={() => {
                  setPresence((current) => {
                    return {
                      ...current,
                      [person.id]: nextPresence[current[person.id]],
                    }
                  })
                }}
              >
                <Avatar>
                  <AvatarFallback>{person.initials}</AvatarFallback>
                  <AvatarBadge className={`${meta.badgeClassName} transition-colors duration-200`}>
                    <span className="sr-only">{meta.label}</span>
                  </AvatarBadge>
                </Avatar>
              </button>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{person.name}</span>
                <span className="text-xs leading-normal text-muted-foreground">
                  <Swap swapKey={status}>{meta.label}</Swap>
                </span>
              </div>
            </div>
          )
        })}
      </div>
      <p className="text-xs leading-normal text-muted-foreground">
        Select an avatar to cycle presence between online, away and offline.
      </p>
    </div>
  )
}

const AvatarSection = () => (
  <ShowcaseSection
    id="avatar"
    title="Avatar"
    module="components/avatar.tsx"
    description="A profile image with initials behind it while the image loads or when it fails, plus presence badges and groups."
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
        <AvatarBadge className="bg-success">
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
    <Demo label="Presence">
      <PresenceDemo />
    </Demo>
  </ShowcaseSection>
)

export { AvatarSection }
