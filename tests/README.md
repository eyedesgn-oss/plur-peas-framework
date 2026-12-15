# Verification

The initial Web Core unit tests cover whitespace, simple Markdown metadata, empty inputs, metadata fallback and static canonical routing. Run npm test from the root using Node.js 22+.

The documentation test checks that relative Markdown file and directory links resolve inside the repository. It is intentionally a simple parser: it does not validate anchors, external URLs, reference-style links or all Markdown syntax. CI is configured to run the suite and synthetic example on Node 22 and 24. Verify the run for each revision separately.

The root suite also checks the synthetic handoff schema, CLI gate, and mocked model transport. The optional [site browser suite](site-qa/README.md) checks responsive layout, axe rules, metadata, local APIs and payload budgets. Lighthouse and production measurements are not included. Record evidence per release. The unit suite is not a full project or repository-security audit.
