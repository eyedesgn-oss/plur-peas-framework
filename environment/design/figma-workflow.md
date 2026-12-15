# Figma Implementation and Mobile Adaptation

Use this procedure for approved page layouts and responsive adaptation. It describes a workflow, not permission to change a project or a Figma file.

## Page implementation

1. Study the task and design only through links supplied by the owner. Read the necessary nested elements of those nodes: structure, dimensions, text, states and assets. If an original component or another node is needed, request its link; do not search other designs independently. Treat Figma as read-only.
2. Reproduce the full text in the corresponding design layer. A short mention by the owner may identify an element rather than replace its content. An explicit instruction to change the text takes precedence; ask when unclear intent affects the content.
3. Before adding an element, find suitable existing components, styles and tokens. Reuse the project's header, footer, menu and dialogs.
4. Build repeated elements as one component rendered from data. Pass page-specific text, images and links as data. Do not extract simple unique elements without a reason.
5. Preserve approved grid, dimensions, behavior and other pages. If an existing component substantially differs from the design, present the difference to the owner rather than changing every instance without authorization.
6. Do not invent missing text, assets, links, states or functionality. Report missing inputs. Result checks follow project instructions and the separately requested [review procedure](result-review.md).

## Mobile adaptation

1. Inspect the owner-provided mobile nodes for structure, grid, dimensions, spacing, states and element placement; request links to any additional required nodes. Do not modify Figma.
2. Inspect the existing page, components, styles, data and UI kit. Reuse shared header, footer, menu, dialogs and badges. If no suitable variant exists, create or extend a reusable component while preserving approved versions on other pages.
3. Identify components and instances in the supplied frame and their equivalents in code. Compare with the original UI kit only when relevant to the task and only through owner-provided links. Where they differ, the page instance takes priority. Report the element and differing parameters; do not change the global component without instruction. Desktop/mobile differences alone are not evidence of a UI-kit discrepancy.
4. Adapt the existing repeated-item component using one representative example. The number of cards comes from page data, not the number shown in the mobile frame.
5. Use the complete text from the current supplied design. Report differences from desktop; do not automatically create two versions. If changing shared copy affects desktop, say so. Explicit owner instructions take precedence. Do not remove data, links or functionality without instruction.
6. Stay within the assigned scope. Report missing mobile states or contradictions with current behavior. Perform result checks only under the project's applicable instructions and the separately requested review scope.
