import { spawnSync } from "node:child_process"
import { lstatSync, symlinkSync } from "node:fs"
import { join } from "node:path"
import process from "node:process"

import { readWorktrees, selectCurrentWorktree } from "#scripts/lib/worktree"

const ENV_FILE = ".env.local"

const pathExists = (path: string): boolean =>
  lstatSync(path, { throwIfNoEntry: false }) !== undefined

const worktrees = readWorktrees()
const [mainWorktree] = worktrees
if (mainWorktree === undefined) throw new Error("git worktree list returned no worktrees")
const currentWorktree = selectCurrentWorktree(worktrees)

const ignoreCheck = spawnSync("git", ["check-ignore", "--quiet", ENV_FILE], {
  cwd: currentWorktree.path,
  encoding: "utf8",
})
if (ignoreCheck.error !== undefined) {
  throw new Error(`git check-ignore failed: ${ignoreCheck.error.message}`)
}
if (ignoreCheck.status === 1) {
  console.error(`[setup-worktree] ${ENV_FILE} is not ignored by git; refusing to continue.`)
  process.exit(1)
}
if (ignoreCheck.status !== 0) {
  const detail =
    ignoreCheck.stderr.trim() ||
    (ignoreCheck.signal !== null
      ? `signal ${ignoreCheck.signal}`
      : `exit code ${ignoreCheck.status ?? "unknown"}`)
  throw new Error(`git check-ignore failed: ${detail}`)
}

const currentEnvPath = join(currentWorktree.path, ENV_FILE)
if (!pathExists(currentEnvPath)) {
  const mainEnvPath = join(mainWorktree.path, ENV_FILE)
  if (!pathExists(mainEnvPath)) {
    console.error(
      `[setup-worktree] Missing ${ENV_FILE} in the main worktree at ${mainEnvPath}. Create it before starting worktrees.`,
    )
    process.exit(1)
  }
  symlinkSync(mainEnvPath, currentEnvPath)
  console.log(`[setup-worktree] Linked ${currentEnvPath} -> ${mainEnvPath}`)
}

const nodeModulesPath = join(currentWorktree.path, "node_modules")
if (!pathExists(nodeModulesPath)) {
  console.log("[setup-worktree] Installing dependencies with bun install --frozen-lockfile")
  const install = Bun.spawn([process.execPath, "install", "--frozen-lockfile"], {
    cwd: currentWorktree.path,
    stdio: ["inherit", "inherit", "inherit"],
  })
  const exitCode = await install.exited
  if (exitCode !== 0) process.exit(exitCode)
}
