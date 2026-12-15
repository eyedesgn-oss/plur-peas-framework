# Design Development Environment

This document describes a reusable design workspace and its handoff procedures. It describes a working project pattern, not an installed starter, a running server, a shared design library or a promise of production readiness. Project-specific assets, identifiers, fonts, brand tokens, private paths and infrastructure have not been transferred.

## Workspace and source of truth

Use the project's canonical checkout and its applicable instructions. Keep the application, components, styles, tokens, tests and documented decisions together; keep generated builds, runtime data, credentials, private evidence and local caches out of version control. Preserve the owner's uncommitted changes. Before modifying anything, inspect the task, branch, revision, working-tree status and relevant source files. A historical environment report is evidence for its own revision and date, not proof of the current checkout or an instruction to restore old paths.

One supported pattern uses React, TypeScript, Next.js App Router, CSS and CSS Modules, with a local component showcase. Payload and PostgreSQL can be added when appropriate. Read the actual manifest, lockfile, runtime pin and environment map in each project; installed packages do not establish that an application feature works. Use the installed framework's applicable documentation and respect its actual version. Reuse shared components and pass changing content through data and props; do not change approved components on unrelated pages without authorization.

Confirm version compatibility and each project's actual test results before reuse. A build does not establish visual or cross-browser acceptance.

## Design workflow

1. Define the requested page or component, expected change and permitted actions. Follow [Figma implementation and mobile adaptation](figma-workflow.md).
2. Read only the owner-provided design nodes required for the task. Inspect the project's existing component system, styles and tokens before creating new elements.
3. Use page data to render repeated components; retain approved behavior and content. Document missing design inputs and unresolved decisions.
4. Perform result review only when requested and in its authorized scope. Use [design result review](result-review.md); distinguish an audit from a review that includes corrections.
5. Report what changed, the checks actually performed, remaining differences and the next step. Do not equate an HTML response or successful build with visual acceptance.

This documentation does not include a project-specific design system, component showcase or local-model context tool.

## Environment safety

Bind local services to loopback where appropriate; use isolated synthetic data and separate runtime secrets. Read scripts before running them: development and build commands may include pre-steps that write files. Do not assume a dev server, test, build or database operation is read-only. Publication, infrastructure changes and migrations require the relevant project authorization. See [web production environment](../README.md) and [release and security](../../standards/release-and-security.md).
