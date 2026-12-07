# Review Guidelines

Be concise and direct. Stay quiet on clean PRs. Do not report formatting, lint, or type issues that CI already checks.

Label every finding clearly as either:
- **[Blocking]**: bugs, data loss, broken upgrades/migrations, security flaws, stale in-repo `docs/` that contradict the code change, or violations of `AGENTS.md` rules.
- **[Nice-to-have]**: non-blocking refactoring, duplication cleanup, or maintainability improvements.

Specific checks:
1. **Migrations (`src/lib/server/db/migrations/`):** Never edit already-applied migrations; existing installs will never run the modified SQL. New schema changes must be in a new migration and safe for non-empty SQLite tables (e.g., no `NOT NULL` column without a default).
2. **Svelte & TypeScript rules (`AGENTS.md`):** Use Svelte 5 without runes. Read page state from `$stores/page`, never `$app/state` (which does not update in non-runes components). Do not use `any`.
3. **In-repo docs (`docs/`):** Verify whether behavior or limit changes contradict `docs/` files, even if the PR description claims no doc updates are needed.
