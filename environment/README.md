# Web Production Environment

This is a reference environment, not a turnkey installer.

For the established design workspace and English adaptations of the page, mobile and review procedures, see [Design Development Environment](design/README.md).

## Canonical workspace

Keep one authoritative checkout, with a protected integration/main branch and an agreed development branch. Preserve user changes and record the baseline commit before editing. The application, documentation, tests, and approved tools belong in the repository. Local caches, logs, database volumes, generated output, credentials and client materials stay outside version control.

```text
web-project/
  AGENTS.md
  README.md
  ENVIRONMENT.md
  site/                  # application and lockfile
  docs/                  # architecture, decisions, design and release evidence
  tools/                 # reproducible local utilities
  output/                # ignored local runtime and verification artifacts
```

## Default website profile

Use a pinned Node LTS release and an npm lockfile, Next.js App Router, React, TypeScript, Tailwind CSS/PostCSS and ESLint. Add Payload CMS with PostgreSQL only when managed content or application data requires it. This profile is a reference for full websites; the framework demos remain dependency-free. Check installed versions against the actual lockfile before changing a project.

## Alternative architecture patterns

- Dynamic web application: Next.js App Router, React, TypeScript, CSS/CSS Modules; use existing design tokens and components. Payload CMS and PostgreSQL are optional, subject to project scope.
- Static site: Next.js static export, a monorepo with shared components and SEO utilities, optional PocketBase service. A static rebuild pipeline can refresh content after authorized CMS changes; do not assume it is configured.
- Edge application: Cloudflare Workers and D1, useful for a standalone intake application.
- Preview: static artifact or isolated staging instance; no production credentials or real client records.

Choose one profile per project. These alternatives are not interchangeable runtime dependencies.

## Setup and verification

1. Read project instructions, package manifest, lockfile, runtime pin and environment map. Confirm actual versions rather than assuming a framework's latest release.
2. Install from the lockfile using the agreed Node version and package manager. Approve dependencies separately; no global runtime changes are required.
3. Create local-only settings from a sanitized example; store secrets in ignored runtime configuration or a secret manager.
4. Bind development servers and databases to loopback by default; use isolated volumes and synthetic data.
5. Run the project's dev, typecheck, lint, test and build commands as applicable. Do not run conflicting processes against the same build directory.
6. Verify real rendered pages and assets. Record PASS, FAIL, BLOCKED or NOT RUN per check. A successful build alone is not visual or production approval.

See [agent workflow](../standards/agent-workflow.md), [design implementation](../standards/figma-to-code.md), and [release gate](../standards/release-and-security.md).

## Current framework scope

The initial executable utility module is separate from application hosting. A generic full-site starter and automated environment installer are future work. No infrastructure is created by this documentation.
