import { Socket } from "node:net"
import { delimiter, join } from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"

import {
  readPortlessAppName,
  readWorktrees,
  selectCurrentWorktree,
  worktreePrefix,
} from "#scripts/lib/worktree"

const POSTGRES_HOST = "127.0.0.1"
const POSTGRES_PORT = 5434

const HELP = `Usage: bun run dev:worktree [--help]

Sets up the current worktree and starts the web dev server through Portless.
Requires the local Postgres from \`bun run up\` at ${POSTGRES_HOST}:${POSTGRES_PORT}.
`

const args = process.argv.slice(2)
if (args.includes("--help") || args.includes("-h")) {
  process.stdout.write(HELP)
  process.exit(0)
}
if (args.length > 0) {
  console.error(`[dev-worktree] Unknown argument: ${args[0]}`)
  console.error("Run with --help for usage.")
  process.exit(1)
}

const setupScriptPath = fileURLToPath(new URL("./setup-worktree.ts", import.meta.url))
const setup = Bun.spawn([process.execPath, setupScriptPath], {
  stdio: ["inherit", "inherit", "inherit"],
})
const setupExitCode = await setup.exited
if (setupExitCode !== 0) process.exit(setupExitCode)

const probePostgres = (host: string, port: number, timeoutMs = 1000): Promise<boolean> =>
  new Promise((resolveResult) => {
    const socket = new Socket()
    let settled = false
    const finish = (reachable: boolean) => {
      if (settled) return
      settled = true
      socket.destroy()
      resolveResult(reachable)
    }
    socket.setTimeout(timeoutMs)
    socket.once("connect", () => finish(true))
    socket.once("timeout", () => finish(false))
    socket.once("error", () => finish(false))
    socket.connect(port, host)
  })

if (!(await probePostgres(POSTGRES_HOST, POSTGRES_PORT))) {
  console.error(`Local services are not reachable: Postgres (${POSTGRES_HOST}:${POSTGRES_PORT}).`)
  console.error("Start them with: bun run up")
  process.exit(1)
}

const worktrees = readWorktrees()
const current = selectCurrentWorktree(worktrees)

if (current.detached && !current.isMain) {
  console.error(
    "[dev-worktree] Linked worktree is detached. Check out a branch to get a unique Portless route.",
  )
  process.exit(1)
}

const appName = readPortlessAppName(current.path)
const prefix = worktreePrefix(current)

if (!current.isMain && prefix === "") {
  console.error(
    `[dev-worktree] Linked worktree branch "${current.branch ?? "HEAD"}" has no Portless prefix and would collide with the main worktree. Check out a non-default branch.`,
  )
  process.exit(1)
}

const hostFor = (worktreePrefixValue: string): string =>
  worktreePrefixValue === "" ? appName : `${worktreePrefixValue}.${appName}`
const host = hostFor(prefix)

for (const other of worktrees) {
  if (other.path === current.path) continue
  const otherPrefix = worktreePrefix(other)
  if (!other.isMain && prefix !== "" && otherPrefix === prefix) {
    console.error(
      `[dev-worktree] Portless prefix "${prefix}" is already used by worktree ${other.path}.`,
    )
    process.exit(1)
  }
  if (hostFor(otherPrefix) === host) {
    console.error(
      `[dev-worktree] Route https://${host}.localhost conflicts with worktree ${other.path}.`,
    )
    process.exit(1)
  }
}

if (current.isMain && current.detached) {
  console.warn("[dev-worktree] Warning: main worktree is detached; using the unprefixed route.")
}

console.log(
  current.isMain
    ? "[dev-worktree] main worktree"
    : `[dev-worktree] worktree ${prefix} (${current.branch ?? "HEAD"})`,
)
console.log(`[dev-worktree] Web: https://${host}.localhost`)

const binDir = join(current.path, "node_modules", ".bin")
const searchPath = process.env.PATH
process.env.PATH =
  searchPath === undefined || searchPath === "" ? binDir : `${binDir}${delimiter}${searchPath}`

const child = Bun.spawn(
  [join(binDir, "turbo"), "run", "dev", "--framework-inference=false", "--filter=@acme/web"],
  {
    cwd: current.path,
    env: process.env,
    stdio: ["inherit", "inherit", "inherit"],
  },
)
process.exit(await child.exited)
