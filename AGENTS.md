<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio project instructions

For work on the scroll-driven smartphone experience, read `docs/PROJECT_CONTEXT.md`, `docs/TECHNICAL_PLAN.md`, and `docs/CURRENT_STATUS.md` before editing. Verify their historical descriptions against the current working tree; the repository is authoritative for actual implementation.

- Preserve the Next.js-generated agent-rules block above these instructions.
- Inspect existing code and git diff before making changes. Preserve user changes; do not reset or revert unrelated work.
- Use existing dependencies and conventions. Read applicable local Next.js documentation as instructed above.
- Work on the current approved stage only. Do not expand scope or add dependencies without approval.
- Distinguish observed reference behavior, user requirements, hypotheses, and verified results.
- For visual changes, test actual browser rendering when available. Compilation is not visual acceptance. Report any unverified checks.
- Update `docs/CURRENT_STATUS.md` after each approved implementation task with evidence, changed files, checks, remaining blockers and next task. Do not mark a stage user-approved without explicit approval.
