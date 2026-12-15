# GitHub backend starter

**Status:** the [file scaffold](backend-starter/README.md) is available in this repository. A runnable backend or separate GitHub template repository has not been created.

Keep the starter files in this repository. A future [GitHub template repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template) can distribute a reviewed starter if needed. Today, copy only the applicable scaffold files into the authorized project workspace; do not copy any existing project history.

## Profiles

- **Static**: skip the backend if there is no server-side requirement. Use a static project starter and fixture data as appropriate.
- **Backend-enabled**: use the same frontend-facing contract for local fixtures and the approved backend implementation. Start with only the required form, content or catalogue features. Add a CMS, database, accounts, payment or custom infrastructure only if the confirmed requirements call for it.

## Proposed scaffold

- Runtime and package-manager pins, lockfile, project README and short agent instructions.
- Versioned API contract and typed frontend client boundary. Agree resource fields, validation errors and state handling. Begin with synthetic fixtures so a frontend can be inserted or checked without production services.
- Health and readiness checks when the deployment needs them; safe server-side validation; no real authentication, email, payments or database integrations enabled by default.
- Local adapter and synthetic tests; guarded optional database migration path; a placeholder-only environment example. Never include copied production config, access identifiers or credentials.
- CI for declared checks with read-only permissions where possible. Preview, deploy and rollback instructions, but no deployment credentials or automatic production release.

A new repository should prove it can install and run from its lockfile with documented compatible versions, return the same response shape from fixtures and the required backend, reject invalid inputs, and pass lint/type checks/test/build where declared. Test one synthetic catalogue and enquiry flow before creating any additional domain starters. Connect a real service only after an explicit project decision and an isolated staging check.
