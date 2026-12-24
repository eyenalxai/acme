# Working style

- Use subagents as much as possible. Parallelize as much as possible.

# Engineering

- Backwards compatibility does not matter. If something needs refactoring, refactor it. Focus on long-term maintenance and best practices.
- Use bun.
- Use Effect's Logger for server logs.
- Do not suppress oxlint rules unless absolutely justified. Explain and surface every suppression.
- Do not add tests for straightforward code. Write a test only for genuinely tricky logic: non-obvious behavior, subtle regressions, complex branching or algorithms, so it earns its maintenance cost.
- Never add tests that only restate the implementation or assert trivial behavior.
- Keep the suite meaningful: remove or fix tests that no longer protect anything real.
- Do not write comments unless they explain a hard "why this way?" question.

# Database

- Generate drizzle migrations with `bun run db:generate`. Never create migration files manually. For a custom migration use `bunx drizzle-kit generate --custom --name=<migration-name>`.
- After a long-lived branch is rebased, its drizzle migrations can collide with `main`. Drop the stale migration files and regenerate with the repo commands: `bun run db:generate` for schema changes, `bunx drizzle-kit generate --custom --name=<name>` for custom migrations. Never hand-edit migration files or create migration files by hand.
- Apply migrations locally only. Running `bun run db:migrate` against a local database is fine. Never apply migrations to staging or production manually.
- Any schema change must be approved by the owner first.
- No data loss unless the owner explicitly says something should be dropped.
- Do not write raw SQL; use Drizzle ORM, even if intermediate results must be stored in memory.
- Never suppress errors unless explicitly allowed.
- The Better Auth tables in `packages/db/src/schema/auth.generated.ts` are generated with `bun run auth:generate` and must never be edited.

# File naming

- Never repeat a shared leading prefix across sibling files. When two or more files in one directory share a leading hyphenated prefix, group them into a directory named after that prefix and drop the prefix from the filenames: `user-admin-options.ts` and `user-member-access.ts` become `user/admin-options.ts` and `user/member-access.ts`.
- Stacked prefixes collapse the same way, one directory per prefix segment: `user-account-email-history.ts` becomes `user/account/email/history.ts`.
- When the directory already names the concept (singular or plural), drop the redundant prefix in place: `users/user-card.tsx` becomes `users/card.tsx`.
- A file named exactly after the prefix (or its plural) stays as the entry file next to the group directory: `report.ts` next to `report/`.
- React hook files keep the `use-` prefix; only the domain prefix after it is grouped or dropped: `use-report-filter-options.ts` becomes `report/filter/use-options.ts`.
- Imports across workspace files use the workspace aliases (`@/*` inside `apps/web`, `@acme/*` package subpaths, `#*` inside workspace packages, and `#scripts/*` inside root scripts); relative imports are lint errors. The shadcn aliases resolve to `@/components/ui`, `@/lib` and `@/hooks`; zujian registry item targets install files under their `zujian` subdirectories (`src/components/ui/zujian`, `src/lib/zujian`, `src/hooks/zujian`).
