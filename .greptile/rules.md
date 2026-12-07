# Review Guidelines

Be concise and direct. Stay quiet on clean PRs. Skip formatting, lint, or type issues that CI already checks.

Severity mapping:
- P0/P1 (blocking): bugs, data loss, broken upgrades/migrations, security flaws, broken tests, stale in-repo `docs/`, or `AGENTS.md` violations.
- P2 (non-blocking): refactoring, duplication cleanup, or minor maintainability improvements.

Repo invariants:
- Never edit already-applied migrations in `src/lib/server/db/migrations/`. New schema changes must be in a new migration and safe for non-empty SQLite tables.
- Svelte 5 without runes. Read page state from `$stores/page`, never `$app/state`. No `any`.
- Check whether changed behavior or limits contradict in-repo `docs/`, even if the PR description says no doc updates are needed.
