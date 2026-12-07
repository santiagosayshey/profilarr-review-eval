# Review Guidelines

Be concise and direct. Stay quiet on clean PRs. Do not report formatting, lint, or style nits that CI checks.

Split every finding clearly into:
- **[Blocking]**: real bugs, data loss, broken upgrades/migrations, security issues, stale in-repo `docs/` contradicting the change, or `AGENTS.md` rule violations.
- **[Nice-to-have]**: non-blocking refactoring, duplication cleanup, or readability improvements.

Repository invariants:
1. **Immutable migrations (`src/lib/server/db/migrations/`):** Editing an already-applied migration is [Blocking] because existing installs never re-run it. Adding a `NOT NULL` column without a default fails on non-empty SQLite tables.
2. **Svelte & TypeScript (`AGENTS.md`):** Svelte 5 without runes. Read page state from `$stores/page`, never `$app/state` (does not update in non-runes components). Avoid `any`.
3. **Technical docs (`docs/`):** Do not trust a PR description that says no doc updates are needed; check whether changed defaults, limits, or behavior contradict files in `docs/`.
