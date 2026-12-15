# Figma-to-Code Workflow

1. Use owner-approved Figma nodes as the design source. Inspect frame hierarchy, grids, dimensions, text, assets, interaction states and existing component instances. Treat Figma as read-only unless editing is authorized.
2. Inventory existing UI kit, tokens, layout primitives, navigation, headers, footers, dialogs and shared components before implementing.
3. Build from reusable components and data-driven instances. Do not hard-code the number of repeated items merely because the design contains a sample count.
4. Preserve approved copy and behavior. Use the complete source text; report missing assets, contradictory states or differences between desktop and mobile. Do not invent missing requirements.
5. Prefer the approved page instance over an assumed generic component. Do not globally change shared styles if a local variation is sufficient.
6. Review block by block in the requested viewport and state, then review the entire page. Compare placement, size, typography, imagery, interaction and content. For an audit, record discrepancies without changing code; for an authorized correction, fix and recheck.
7. Claim pixel-perfect equivalence only for the exact views actually compared with approved design evidence; report unresolved differences and inaccessible sources.

## Editorial and catalog layouts

Use a consistent article template, semantic headings, a responsive grid, readable single-column mobile content and consistent captions. Preserve technical terms, measurements, product data and links. Adapt images without distorting them; use descriptive alt text for meaningful images and empty alt text for decorative imagery.
