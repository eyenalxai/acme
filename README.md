# acme

A full-stack web-app starter with no product domain. TanStack Start and React 19 run in
the browser. Effect v4, oRPC, Drizzle and Better Auth run on the server. varlock manages
the environment, ui-sdk provides the component behaviors behind the shadcn-installed kit,
and Bun and Turbo provide the tooling. The Notes example is the end-to-end reference that
shows how to wire a feature. [AGENTS.md](./AGENTS.md) is the operating manual. The
component kit, showcase and shadcn registry live at
[eyenalxai/zujian](https://github.com/eyenalxai/zujian); acme installs the components it
uses from that registry with the shadcn CLI.

## Requirements

- Bun 1.5.0
- Node >=22.12.0
- Docker, for the local Postgres

## Local development

Create a gitignored `.env.local` at the repository root with `BETTER_AUTH_SECRET`,
`GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` before you run migrations or the app.
Those commands run `varlock run`, so the load fails without them.

```bash
bun install
bun run up             # Postgres on host port 5434
bun run db:migrate     # apply migrations
bun run dev:worktree   # https://acme.localhost via Portless
```

`bun run dev:worktree` works from the main checkout or a linked worktree. It first
runs `scripts/setup-worktree.ts` directly, which verifies root `.env.local` is
gitignored, symlinks the main worktree's file into a linked worktree that has none
(failing clearly if the main worktree has no `.env.local`; existing files and symlinks
are left untouched), and runs `bun install --frozen-lockfile` when the worktree's root
`node_modules` is missing. It then checks Postgres at `127.0.0.1:5434` and fails with
a `bun run up` hint when unreachable, rejects detached linked worktrees, duplicate
Portless prefixes and route conflicts, and starts the web app through Portless. The
first run starts the local Portless proxy, which may prompt to install its background
service and trust its local CA. `bun dev` still starts the workspace dev tasks through
Turbo.

The main checkout serves `https://acme.localhost`. A linked worktree prefixes the host
with the last segment of its branch name, sanitized for DNS: branch `feat/notes`
serves `https://notes.acme.localhost`. Portless assigns each worktree its own upstream
port, and the dev wrapper derives `APP_URL` from the Portless URL so Better Auth
redirects use the current worktree origin; `.env.development` is the committed
main-checkout fallback.

## Shared database

All worktrees share the local Postgres database and, through the symlink, the main
checkout's root `.env.local` (edits there affect the main checkout). Migrations are
manual: confirm `DATABASE_URL` points at localhost, then run `bun run db:migrate` from
the repository root. Never apply migrations against staging or production by hand.
For a risky schema branch, create a separate database in the same local Postgres
container and point that worktree at it (for example with a `DATABASE_URL` override on
that worktree's commands).

## Secrets

Every variable is declared in [.env.schema](./.env.schema). Secrets and machine-specific
values go in a gitignored `.env.local`, which varlock validates on load. Development
needs `BETTER_AUTH_SECRET`, `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` in `.env.local`.
The load fails in every environment when one of them is missing. Staging and production
receive every value as an injected environment variable. `bunx varlock load` checks the
current environment. `bunx varlock load --agent` prints the environment as redacted JSON.

## GitHub sign-in

Create a GitHub OAuth app with the callback URL
`${APP_URL}/api/auth/callback/github`. The main checkout uses
`https://acme.localhost/api/auth/callback/github`. Put the app credentials in
`.env.local` as `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`.

Signing in from a prefixed worktree origin such as `https://notes.acme.localhost`
requires wildcard callback matching on the OAuth app callback URL (for example
`https://*.acme.localhost/api/auth/callback/github`). GitHub enables wildcard callback
matching by default for apps created before August 2026; enable it for newer apps.
Otherwise use the main checkout for sign-in.

## Checks

```bash
bun run check          # format, lint and typecheck every workspace
bun run check:env      # validate the environment and scan the source for leaks
```
