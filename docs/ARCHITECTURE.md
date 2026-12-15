# Framework architecture

The framework is a kit of replaceable building blocks for an AI-assisted delivery process. A stage consumes a recorded artifact and returns another one. Codex proposes and implements bounded steps; the designer, client and release owner approve decisions in their own areas. The same process works with hand-built components.

## Building blocks

| Block | Input | Output | Status |
| --- | --- | --- | --- |
| [Brief](../brief/README.md) | Project goals and answers | Validated brief and agent handoff | Synthetic CLI and browser demo |
| [Design research](../templates/figma-agent/README.md) | Brief, approved references and available design system | Evidence notes, interaction patterns and constraints | Portable instructions |
| Component selection | Research notes, stack and project constraints | A component manifest with verified sources | Protocol below |
| [Backend scaffold](../templates/backend-starter/README.md) | Approved implementation profile and required capabilities | File stubs, project plan and responsibilities | Scaffold only; no server or GitHub template configured |
| Frontend and [Web Core](../packages/web-core/README.md) | Approved interfaces, tokens and content | Frontend integrated against the service contract | SEO and routing utilities and a read-only starter run |
| [Motion](../standards/motion.md) | Approved design and interaction rules | A basic pass, with enhanced motion only where agreed | Documented |
| [Verification and release](../standards/release-and-security.md) | Release candidate, evidence and approvals | Verified staging preview or published site | Documented with optional local and staging templates |

## Delivery stages

See the [six-block pipeline diagram](PIPELINE.md) for a compact view of the same approvals.

| Stage | Do the work | Exit artifact or gate |
| --- | --- | --- |
| 1. Brief | Ask one question per screen. Validate relevant answers and record unanswered decisions. | Confirmed brief, project profile, scope and acceptance criteria. No implementation handoff before approval. |
| 2. Research | The designer describes reference patterns, what works and what to avoid. Capture mobile behavior, interaction and accessibility, not just screenshots. | Designer-reviewed reference notes and proposed screen priorities. |
| 3. Match components | Codex compares the approved references with a small set of compatible components. Use the existing design system first. | Designer-approved shortlist with sources, decisions and rejected options. |
| 4. Prototype and approve | Build a clickable prototype with representative content. Demonstrate navigation and key states on mobile and desktop, including narrow and intermediate layouts. Iterate with the designer first; then show the agreed revision to the client. | Record the prototype revision, designer review, client approval and remaining scope changes. |
| 5. Final design | Refine the approved flows, typography, tokens, layout and component variants. Keep adaptation rules from the prototype; define loading, empty, error, success, keyboard and reduced-motion behavior where relevant. | Versioned final design and interaction notes for implementation. |
| 6. Assemble and integrate | Select the static or backend-enabled starter. Build the front against fixtures first, then connect it to approved backend capabilities without changing the contract silently. Apply [basic motion](../standards/motion.md); add enhanced motion only where approved. | Reproducible build, verified contracts and a change summary. |
| 7. Verify and preview | Run declared tests and build. Check responsive rendering, accessibility, forms, metadata, performance and motion on representative devices. Use an access-controlled staging preview where required. | QA evidence and release candidate. Build success alone is not visual or client approval. |
| 8. Publish | Follow the [site launch procedure](../standards/site-launch.md). Select hosting by actual runtime needs. Rehearse the deploy and rollback, get explicit production authorization, then deploy. Verify the served revision, HTTPS, key routes and authorized forms. | Release record with revision, URL, observed checks and rollback point. Indexing is a separate decision. |

## Component sources

- [shadcn/ui documentation](https://ui.shadcn.com/docs): start here for primitives and composable patterns compatible with the project's stack. Check the source and license of any registry item, especially third-party entries.
- [21st.dev catalogue](https://21st.dev/): use it to discover advanced blocks or motion patterns when approved references warrant them. Treat each component as a separate review. Check its upstream repository, license and dependencies and the [marketplace terms](https://21st.dev/terms); a demo or preview is not permission to reuse its media.

Keep the manifest small: component role, selected source URL and pinned revision, license and attribution, dependencies, token mapping, responsive states, keyboard behavior and verified checks. Prefer existing components, then one verified external choice, then a purpose-built component. Don't bulk-install registries or mix competing primitives for the same role without a reason.

## Keep the kit small

Choose a project profile and a few independent capabilities, not a bespoke stack for every brief. A component should have a defined role and states; a service should have a versioned contract and fixtures. Agree the contract before integration so design/front and backend can work in parallel. Keep approved revision references beside their acceptance criteria. Store any client artifacts in the authorized project workspace, not in this framework.

Use static hosting for an actual static export. Use a managed runtime or a VPS only when server features or infrastructure requirements justify it. Neither the framework nor an AI agent grants production access or permission to publish.
