# AI-Ready Design System

**Status — proposal for a studio website pilot.** This document describes a handoff for people and coding agents. It adds no runtime, dependency, approval gate or production integration.

A team can launch a small site and add a service page later using existing design decisions. Test whether a second contributor can reuse the same components with less rework. Measure the result before promising time savings. New pricing, booking or payment logic still requires its own requirements and tests.

## System inventory

| Part | What the project maintains | What a contributor can verify |
| --- | --- | --- |
| 01. Brand identity | Approved marks, clear space, imagery, illustration style, voice, copy examples and misuse examples | A new page uses the right mark, image treatment and tone. |
| 02. Design tokens | Machine-readable primitives and semantic aliases for color, typography, spacing, layout, radii, elevation and motion. Map each role to the implementation. | A change to a shared token reaches its consumers without local overrides. |
| 03. UI kit | Design variants for controls, forms, navigation, cards and dialogs. Include focus, disabled, loading, empty, error and success states where applicable. | Each design variant maps to a named implementation or a recorded gap. |
| 04. Component library | Working components, import paths, inputs, defaults, slots, events, accessible behavior, examples and tests | A contributor can render the actual component and exercise its states in isolation. |
| 05. Patterns and templates | Approved compositions, content limits, responsive rules and example page flows | A contributor can assemble a new page and explain why each pattern fits. |
| 06. Motion | Triggers, durations, easing, interruption behavior and reduced-motion alternatives | Every action remains usable with motion reduced and with a keyboard. |
| 07. AI guidelines | Context entry point, permitted edits, reuse order, example tasks, validation commands and escalation rules | An agent can locate the implementation, flag missing variants and report exactly what it changed. |
| 08. Assets | Versioned icons, images, fonts and other source files with ownership, permitted use, export sizes and alternative text guidance | The team can locate a permitted asset and reproduce its export. |

## How to maintain the handoff

The project owns the source files. Keep a versioned index with one row per item. Record its stable ID, category, purpose, design reference, implementation path or export, examples, validation method, owner, revision and status (proposed, approved or deprecated). Include a replacement and migration note for retired items.

Use the approved design for visual intent, token definitions for values and tested code for runtime behavior. If these conflict, document the discrepancy for design review. Update the example, index and checks with the component. Keep client assets, private guidance and credentials out of the shared framework.

A private project catalogue can present the UI kit alongside live examples, supported states, code usage and change history. Render examples from the same components the site imports. Enforce access on the server for private documentation and assets. Give agents access only to the project material needed for the task.

## Agent workflow

1. Read the project brief, approved revision and component index. Identify the target scenario and acceptance checks.
2. Select approved patterns, components, tokens and assets. Give the relevant IDs and explain any gaps before introducing a new pattern.
3. Build a preview with representative fixture content. Keep page copy and layout separate from business rules and live services.
4. Check narrow, intermediate and wide layouts, keyboard operation, focus, contrast, long text and reduced motion. Exercise relevant loading and error states. Compare shared components on existing pages.
5. Return the preview revision, reused IDs, proposed additions, checks run, failures and open decisions. Apply the review and release process in [Framework architecture](ARCHITECTURE.md).

## First pilot — extend the studio homepage

**Input.** Use an approved project card, heading, link, spacing and type tokens, one section template and synthetic content. Record the baseline revision. Start with the project's existing tooling.

**Task.** Add a second project and a service teaser to a preview. Then use the same material to assemble a new service page. Ask another contributor or a fresh agent session to repeat the page task from the index alone.

**Acceptance.** Both previews reuse the approved components. There are no unexplained hard-coded design values or duplicate components. Links and keyboard focus work. Long titles fit at all three widths. A shared token change is reflected in both previews and can be reverted. The baseline page retains its approved behavior.

**Evidence.** Record revision, time spent, manual corrections, reused and missing components, visual differences and reviewer decision. Compare with a similar change made before the pilot. Record unknowns when no baseline exists.

## Where this fits

During research and component selection, inventory what already exists. At prototype and final design, agree on variants, patterns and tokens. During implementation and QA, connect examples to the code and verify behavior. At handoff, share the index, access instructions and a worked example with the project owner. Revisit this proposal when changing component selection, design handoff or agent guidance.
