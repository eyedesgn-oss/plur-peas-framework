---
name: build-screen
description: Assemble a screen in an authorized Figma file from the mapped design-system components and patterns.
---

# Build a Screen

1. Read `ds/playbook.md`, `ds/patterns.md`, `ds/INDEX.md`, `ds/tokens.md` and `ds/figma.md`. If the map is missing, run `ds-map` first.
2. Choose a pattern, ordered blocks and actual component variants. Use reference analysis if available; do not duplicate completed screens as the implementation.
3. Present a top-to-bottom plan listing each mapped component, variant and text. If something is missing, identify it and suggest an existing component and tokens as a basis. Wait for the owner's approval before assembly.
4. After approval, create any authorized missing component on the designated component page from a similar component and approved tokens. Add its name, node ID, variants and purpose to `ds/INDEX.md`.
5. Work only in the authorized file and destination. Create a frame using the playbook's dimensions, positioned next to the existing screens as appropriate. Use vertical auto layout, approved spacing and a variable for the background. Add mapped component instances by ID; set variants and text through component properties. Do not detach instances or draw over them.
6. Capture the frame and compare it with the approved plan and pattern. Check ordering, overlap and text clipping; correct issues within the authorized scope. Compare against the playbook and run `anti-slop`.
7. Deliver the screenshot and frame link, list components and corrections, and record a concise playbook rule when an owner correction reveals a reusable rule. If the integration cannot perform or verify a step, report it rather than claiming success.
