# Agent instructions

## Start a website project

1. Read [README](README.md) and [architecture](docs/ARCHITECTURE.md). Identify the last approved artifact and current stage. If there is no approved brief, start with the [brief](brief/README.md); do not infer scope or approval.
2. For each stage state the inputs, expected output, acceptance checks and who decides. Work through the current stage; record evidence and stop at designer review, client approval or production release when their decision is needed.
3. Use approved project components first. For external options, record exact source/revision, license, dependencies and interaction checks. Ask before adding an unapproved dependency or real integration. Never import client or reference media into the framework.
4. Separate the frontend contract from backend setup. Start from fixtures. Use [the backend scaffold](templates/backend-starter/AGENTS.md) only for necessary server features. Fill its project plan and implement the selected files before starting the service.
5. Demonstrate mobile and desktop behavior at prototype and final-design review. Apply [motion rules](standards/motion.md). Before release follow [the site launch procedure](standards/site-launch.md) and report the exact revision, QA evidence, proposed target and rollback checkpoint; treat publishing and indexing as separate decisions.

## General rules

- Read relevant module documentation, [agent workflow](standards/agent-workflow.md), and project instructions before editing.
- Distinguish existing behavior, planned work and verified results.
- Keep reusable code separate from client assets and confidential information.
- Never commit secrets, personal data or production credentials.
- Prefer small, reviewable changes and preserve existing behavior unless a change is requested.
- Run relevant tests and report actual outcomes and limitations.
- Preserve source provenance and attribution when adapting a standard; do not treat a documented proposal, synthetic test or historical result as a current production capability.
- The documentation link test does not verify anchors or external links. CI configuration alone is not evidence that a remote run passed.
- Do not deploy, migrate production data or change repository visibility without the required authorization and checks.

## Design system navigation

- [AI-Ready Design System](docs/AI-READY-DESIGN-SYSTEM.md) — optional pilot proposal, eight-part inventory and reuse checks. Consult it when evolving component selection, design handoff or AI guidance.
