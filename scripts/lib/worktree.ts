import { spawnSync } from "node:child_process"
import { createHash } from "node:crypto"
import { readFileSync } from "node:fs"
import { join, resolve, sep } from "node:path"
import process from "node:process"

type Worktree = {
  readonly path: string
  readonly branch: string | null
  readonly detached: boolean
  readonly isMain: boolean
}

type PendingWorktree = {
  path: string
  branch: string | null
  detached: boolean
}

const DEFAULT_BRANCHES = new Set(["main", "master"])

const sanitizeLabel = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "")

const truncateLabel = (label: string): string => {
  if (label.length <= 63) return label
  const hash = createHash("sha256").update(label).digest("hex").slice(0, 6)
  const prefix = label.slice(0, 56).replace(/-+$/, "")
  return `${prefix}-${hash}`
}

const parseWorktrees = (output: string): Worktree[] => {
  const worktrees: Worktree[] = []
  let pending: PendingWorktree | null = null

  const flush = () => {
    if (pending === null) return
    worktrees.push({
      path: pending.path,
      branch: pending.branch,
      detached: pending.detached,
      isMain: worktrees.length === 0,
    })
    pending = null
  }

  for (const rawLine of output.split("\n")) {
    const line = rawLine.endsWith("\r") ? rawLine.slice(0, -1) : rawLine
    if (line === "") {
      flush()
      continue
    }
    if (line.startsWith("worktree ")) {
      flush()
      pending = {
        path: resolve(line.slice("worktree ".length).trim()),
        branch: null,
        detached: false,
      }
      continue
    }
    if (pending === null) continue
    if (line === "detached") {
      pending.detached = true
      continue
    }
    if (line.startsWith("branch ")) {
      const ref = line.slice("branch ".length).trim()
      pending.branch = ref.startsWith("refs/heads/") ? ref.slice("refs/heads/".length) : ref
    }
  }
  flush()
  return worktrees
}

const readWorktrees = (): Worktree[] => {
  const result = spawnSync("git", ["worktree", "list", "--porcelain"], { encoding: "utf8" })
  if (result.error !== undefined) {
    throw new Error(`git worktree list failed: ${result.error.message}`)
  }
  if (result.status !== 0) throw new Error(`git worktree list failed: ${result.stderr.trim()}`)
  return parseWorktrees(result.stdout)
}

const selectCurrentWorktree = (worktrees: readonly Worktree[]): Worktree => {
  const resolvedCwd = resolve(process.cwd())
  const matches = worktrees.filter(
    (worktree) => resolvedCwd === worktree.path || resolvedCwd.startsWith(`${worktree.path}${sep}`),
  )
  const current = matches.toSorted((a, b) => b.path.length - a.path.length)[0]
  if (current === undefined) {
    throw new Error(`Current directory ${resolvedCwd} is not inside a git worktree`)
  }
  return current
}

const worktreePrefix = (worktree: Worktree): string => {
  if (worktree.isMain || worktree.detached) return ""
  const { branch } = worktree
  if (branch === null || branch === "" || branch === "HEAD" || DEFAULT_BRANCHES.has(branch)) {
    return ""
  }
  const label = branch.split("/").pop() ?? ""
  return truncateLabel(sanitizeLabel(label))
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value)

const readPortlessAppName = (root: string): string => {
  const packageJsonPath = join(root, "apps/web/package.json")
  const packageJson: unknown = JSON.parse(readFileSync(packageJsonPath, "utf8"))
  const portless = isRecord(packageJson) ? packageJson.portless : undefined
  const name = isRecord(portless) ? portless.name : undefined
  if (typeof name !== "string" || name.trim() === "") {
    throw new Error(`${packageJsonPath} must declare a non-empty portless.name`)
  }
  return name.trim()
}

export { readPortlessAppName, readWorktrees, selectCurrentWorktree, worktreePrefix }
export type { Worktree }
