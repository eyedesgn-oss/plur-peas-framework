# Web Production Framework

A framework for AI-assisted website development. It connects a structured project brief to an implementation plan, engineering standards, and checks that humans can verify.

## Development status

Early-stage release candidate. Web Core provides runnable metadata and routing helpers. A runnable catalogue example demonstrates the dynamic brief and prepares an agent handoff; it does not call an AI model. Brief Cabinet is a separate application. This repository does not yet include a website generator or a hosted briefing service.

## Start here: from brief to publication

Use this repository as a playbook and a kit of reusable parts, not as a one-click generator. Open it in Codex and ask it to start at the brief or identify the current stage. It should report what it will use, what it will produce and where you need to make a decision.

1. Complete the dynamic brief, one question per screen, and approve the scope.
2. The designer researches and describes references. Codex proposes compatible components and records their sources.
3. Build a clickable responsive prototype. Iterate with the designer, then get client approval of the reviewed revision.
4. Finalize design and adaptation rules. Use basic motion by default; approve enhanced motion separately.
5. Assemble the front from approved blocks and connect an approved backend starter only when needed.
6. Verify in preview, then follow the [site launch procedure](standards/site-launch.md) before publishing to hosting or a VPS.

See the [stage-by-stage architecture](docs/ARCHITECTURE.md), [Next.js backend scaffold](templates/backend-starter/README.md), and [Codex instructions](AGENTS.md). The [synthetic brief](brief/README.md) already runs locally with no model or external service. The backend scaffold contains file stubs and checklists only. A full site starter, runnable backend and deployment adapters are not implemented yet.

## Quick start

Node.js 22 or newer; no external dependencies.

```sh
npm test
npm run example
npm run example:brief
npm run example:brief:screen
```

## Repository map

| Location | Purpose |
| --- | --- |
| [environment/](environment/README.md) | Web development environment and architecture patterns |
| [standards/](standards/README.md) | Engineering, design, responsive, SEO and release protocols |
| [brief/](brief/README.md) | Dynamic briefing and AI handoff contract |
| [preview/](preview/README.md) | Static preview publishing workflow |
| [packages/web-core/](packages/web-core/README.md) | Executable metadata and routing utilities |
| [templates/](templates/README.md) | Reusable project documents |
| [examples/](examples/README.md) | Synthetic examples |
| [tests/](tests/README.md) | Verification strategy |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Framework architecture |
| [AGENTS.md](AGENTS.md) | Agent operating instructions |
| [ROADMAP.md](ROADMAP.md) | Development roadmap |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution guidance |
| [SECURITY.md](SECURITY.md) | Security and confidentiality |
| [CHANGELOG.md](CHANGELOG.md) | Change history |

## License

This private release candidate includes an [MIT license](LICENSE) for its selected contents; it has not been published. The license does not extend to separate applications, client material, or third-party assets.
