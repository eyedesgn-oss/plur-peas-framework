# Web Production Framework

A framework for AI-assisted website development. It connects a structured project brief to an implementation plan, engineering standards, and checks that humans can verify.

## Development status

Early-stage release candidate. Web Core provides runnable metadata and routing helpers. The synthetic catalogue brief and handoff validator are runnable without an AI model. The optional model demo only drafts suggestions for review from synthetic inputs. Brief Cabinet is a separate application. This repository does not yet include a website generator or a hosted briefing service.

## Start here: from brief to publication

Use this repository as a playbook and a kit of reusable parts, not as a one-click generator. Open it in Codex and ask it to start at the brief or identify the current stage. It should report what it will use, what it will produce and where you need to make a decision.

1. Complete the dynamic brief, one question per screen, and approve the scope.
2. The designer researches and describes references. Codex proposes compatible components and records their sources.
3. Build a clickable responsive prototype. Iterate with the designer, then get client approval of the reviewed revision.
4. Finalize design and adaptation rules. Use basic motion by default; approve enhanced motion separately.
5. Assemble the front from approved blocks and connect an approved backend starter only when needed.
6. Verify in preview, then follow the [site launch procedure](standards/site-launch.md) before publishing to hosting or a VPS.

See the [stage-by-stage architecture](docs/ARCHITECTURE.md), [Next.js backend scaffold](templates/backend-starter/README.md), and [Codex instructions](AGENTS.md). The [synthetic brief](brief/README.md) already runs locally with no model or external service. The backend scaffold remains a planning asset. A separate [working Next.js example](examples/website-starter/README.md) implements a read-only synthetic catalogue and process health API. The [pipeline diagram](docs/PIPELINE.md) shows the required approvals.

## Quick start

Node.js 22 or newer; no external dependencies.

```sh
npm test
npm run example
npm run example:brief
npm run example:brief:screen
```

## Exercise the full synthetic path

In a shell from the root, run the commands below (use UTF-8 output redirection). The browser preview is loopback-only.

```sh
node bin/framework.mjs brief --no-enquiry > brief-demo.json
node bin/framework.mjs validate brief-demo.json
node bin/framework.mjs site brief-demo.json --check
npm --prefix examples/website-starter ci
npm --prefix examples/website-starter run build
node bin/framework.mjs site brief-demo.json
```

Open http://127.0.0.1:3100/. The CLI validates the approved synthetic artifact before launching the read-only example. Checkout and enquiry requirements fail this gate because they are not implemented in the starter. This path does not generate arbitrary websites or verify approval outside the demo.

Run `node bin/framework.mjs --help` for the interactive demo and optional [clarification adapter](brief/providers/README.md). [Browser QA](tests/site-qa/README.md), [preview adapters](preview/adapters/README.md) and [motion snippets](examples/motion/README.md) are separate, opt-in tools. No production service is connected.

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

The repository includes an [MIT license](LICENSE) for its selected contents. This does not imply a tagged release. The license does not extend to separate applications, client material, or third-party assets.
