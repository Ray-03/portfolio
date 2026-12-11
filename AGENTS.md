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

## Animus backdrop

- Keep Animus visible and responsive to mouse movement on the homepage and Work Detail. Nearby particles connect to the cursor even while it moves over page content. Preserve window-level pointer detection and the `grab` interaction during lazy-loading or performance changes.
- With `prefers-reduced-motion: reduce`, keep ambient particle positions static and preserve the cursor links. Ensure render throttling keeps those links responsive.
- After changing Animus, verify in a real browser that lines follow the cursor over page content on the homepage and Work Detail, with and without Reduced Motion.

## Work Detail

- Align text-only contributions with the left edge of the article content column. Use the same alignment for headings and prose across all projects.

- Every existing and new `/[lang]/work/[slug]` page uses the shared `WorkArticle` component in `components/portfolio/work-article.tsx`. The Trainge layout defines the template for every project.
- Supply localized project differences through `composeWork` and `WorkContent`. Use the shared article header, metadata sidebar, contribution index, continuous sections, and screenshot gallery across all locales. Extend the shared template when a project needs a new presentation capability. Keep project-specific data in the composers and dictionaries.

## Formatting and validation

- Follow the existing style in each file. When Prettier is installed in the active checkout, format the files that need it individually. Keep repository-wide formatting in a separate commit.
- Fix the cause of a failing test. Update assertions when the requested behavior changes, and explain why in the change summary.
- For application code changes, lint the affected files with `npm run lint -- <paths>` and run `npm test` for the production build and smoke tests. Report the checks you ran and their results.
- Push with the Husky pre-push hook active so a failing build or test blocks the push.
