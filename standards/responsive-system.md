# Fluid Responsive System — generalized v1.1 baseline

Status: release-candidate design method; validate through a project-specific pilot before adoption.

## Design inputs and range

Use two approved master frames (1920 CSS px desktop and 390 CSS px mobile) when sufficient. Add intermediate component states or a third master where content cannot be resolved unambiguously. Test from 320 to 2560 CSS px; this is a QA range, not a prescribed set of breakpoints.

## Layout contract

- Prefer normal flow, Flexbox, Grid, intrinsic sizing, min/max constraints and content-based media queries.
- Use bounded fluid typography and spacing selectively with clamp(), relative units and approved tokens. Preserve text zoom and reflow.
- Use minmax(0, 1fr) or min-inline-size: 0 when intrinsic overflow requires it.
- Use container size queries, dynamic viewport units and responsive media only when supported by the actual browser policy.
- Separate full-width backgrounds from bounded content. Above the desktop master, do not scale text or increase columns automatically.
- Never use global transform: scale(), zoom or viewport-driven root font scaling as the primary responsive strategy.
- Preserve logical reading order, keyboard access, touch interactions and reduced-motion behavior.

Choose column counts, margins and gaps from the approved design and content; do not treat a grid from another project as a default.

## Execution phases

AUDIT: inventory actual stack versions, browser support, component contracts, baseline screenshots, overflow and proposed pilot; no repository changes. PILOT: implement only the approved page/component and verify results. ROLLOUT: propagate only after pilot approval. Deployment is separate.

Verify actual browser policy before selecting technologies; check intermediate widths, zoom, long content, keyboard navigation, dialogs and mobile orientation. Record the exact device/browser and evidence; mark unavailable tests NOT RUN. Do not claim production readiness from a pilot.
