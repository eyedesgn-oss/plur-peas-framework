# Next.js backend scaffold

This folder contains names and responsibilities, not application code. It intentionally has no runnable server, route handlers, database, business domain, or integrations. Keep server code and private environment configuration outside the browser bundle.

| Starter file or directory | Materialized destination and task |
| --- | --- |
| [PROJECT-PLAN.json](PROJECT-PLAN.json) | Record profile and missing decisions; do not copy this as production config. |
| [package.json.example](package.json.example) | Initialize or merge the app manifest. Assign reviewed Next.js/React/TypeScript versions and commit the project lockfile. |
| [tsconfig.json.example](tsconfig.json.example) | Configure strict TypeScript and the app's build settings. Prefer the existing Next.js configuration when present. |
| [.gitignore.example](.gitignore.example) | Merge ignore rules before introducing environment variables. |
| [.env.example](.env.example) | Enumerate approved variable names and document how to obtain them. Keep values empty and actual settings outside Git. |
| [src/app/api/v1](src/app/api/v1/README.md) | Add only approved resource route handlers. The proposed route file outline is not active. |
| [src/contracts](src/contracts/README.md) | Materialize [a resource contract](src/contracts/resource.ts.template); define request/response types, error codes, schema version and synthetic fixtures. |
| [src/server](src/server/README.md) | Review [configuration](src/server/config.ts.template) and [service](src/server/service.ts.template) stubs; keep optional access/storage adapters server-side. |
| [tests](tests/README.md) | Use the [contract test outline](tests/contract.test.ts.template) and add integration tests as part of implementation. |
| [AGENTS.md](AGENTS.md) | Rules and handoff contract for Codex. |

The default is to integrate with the same Next.js App Router workspace. Split services only when a requirement justifies the extra boundary. Static sites may skip this entire scaffold. Production release remains subject to [the launch checks](../../standards/site-launch.md).
