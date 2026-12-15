# Pipeline at a glance

The names below are recommended project artifacts, not files that the framework silently creates. Obtain approval in the project workspace and record the reviewer and revision. A synthetic approval marker is not a signed decision.

```mermaid
flowchart TD
  A["1. Brief: brief.json"]
  G1{"Scope approved?"}
  B["2. Research: references.md + components.json"]
  C["3. Prototype: preview URL + review.md"]
  G2{"Designer and client approve?"}
  D["4. Final design and build: design.md + handoff.json"]
  E["5. Verify: QA report + staged preview"]
  G3{"Release owner approves?"}
  F["6. Publish: release record + rollback reference"]
  A --> G1
  G1 -- Yes --> B
  G1 -- Revise --> A
  B --> C --> G2
  G2 -- Yes --> D
  G2 -- Revise --> C
  D --> E --> G3
  G3 -- Yes --> F
  G3 -- Fix and recheck --> E
```

[Architecture](ARCHITECTURE.md) splits research from selection and final design from integration for its more detailed eight-stage checklist. This six-block view groups those checkpoints; it does not skip them. Indexing and the handling of real submissions remain separate approvals. The local synthetic path stops at the verification stage.
