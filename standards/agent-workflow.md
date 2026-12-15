# AI-assisted Engineering Workflow

## Scope and evidence

- Read the applicable AGENTS.md and project instructions first; establish task scope, source of truth, baseline branch/commit and working-tree status.
- Distinguish audit (read-only), pilot (approved limited implementation), rollout (approved propagation) and release (separate authorization).
- Preserve user edits; never use destructive Git operations to resolve an unrelated issue.
- Read only the files and design nodes necessary for the task. Reuse existing architecture, libraries, components and tokens.
- Ask for a design decision when an ambiguous change would affect approved behavior. Record the precise blocker and continue independent work within scope.
- Do not install dependencies, update the runtime, run migrations, commit, push or deploy beyond the authorized scope.

## Agent portability

Codex and OpenCode operate on the same canonical checkout when explicitly configured to do so. Their permissions, connectors, models and sandbox capabilities do not transfer automatically. Maintain a short environment map and a handoff containing the baseline, changed files, active commands, tests and open decisions. Review the exact commands before granting elevated execution. Never disclose environment files, private keys, live credentials, database dumps or customer records to an external model. A different provider or paid model requires separate approval.

## Verification and handoff

For each change, report the actual checks performed and their evidence, remaining limitations, and the next safe step. A successful build is not evidence of browser QA. Never label an unexecuted check PASS. Keep release and production approvals separate from development.

## Website delivery baseline

- Start with the approved brief, target routes, acceptance rules, and named sources of truth. If scope, SEO indexing, or release approval is unresolved, record it; do not infer consent.
- Implement the contract with semantic content, reusable tokens and components, and normal layout flow. Check keyboard navigation, focus, forms and horizontal overflow at agreed reference sizes and intermediate widths. Avoid hiding global overflow to mask layout errors.
- Run the commands supported by the project lockfile and manifest: clean install, lint, type checks, tests and build as applicable; validate rendered pages separately.
- Verify metadata, canonicals and sitemap against published routes only when appropriate. Keep private previews access-controlled independently of indexing, use synthetic fixtures, and preserve a rollback checkpoint.
