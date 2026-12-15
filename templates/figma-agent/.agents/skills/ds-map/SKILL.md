---
name: ds-map
description: Map an authorized Figma design system into a local component catalog, tokens, screen patterns and assembly rules.
---

# Design System Map

Read the approved design-system file and record only the information needed to assemble screens. This skill reads Figma and writes the local map; it does not modify the Figma file.

1. Obtain the owner's file link and verify that the available Figma integration can read the specified nodes. If access or required tools are unavailable, report the limitation. Edit access is a separate requirement for later assembly.
2. Inspect page and top-level metadata. Identify foundations, components and screens. List legacy, draft and archive pages as excluded in `ds/figma.md`; do not inspect their contents unless authorized.
3. Inspect component sets and individual components, variants and properties. Read available variables for colors, spacing and radii, and text styles. For each screen pattern, inspect one authorized example to identify its component order and frame size.
4. Create the local map:
   - `ds/figma.md`: authorized file reference, page names and IDs, intended destination for new screens if approved, and excluded pages.
   - `ds/INDEX.md`: one entry per component, with name, node ID, available variants and text properties, and purpose from its actual description.
   - `ds/tokens.md`: variable names and values, text styles and sizes, spacing and radii.
   - `ds/patterns.md`: purpose, ordered components and variants, relevant section rules and example references. Examples are for checking, not copying.
   - `ds/playbook.md`: up to ten initial rules supported by the system, component descriptions and patterns, including frame size, margins, primary action and font where available.
5. Verify every recorded name and ID against the inspected source; mark utility components instead of hiding them. Do not invent missing information. Report counts of components, variants, variables and styles, identified patterns and inaccessible material.
