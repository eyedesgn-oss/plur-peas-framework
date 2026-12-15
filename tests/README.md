# Verification

The initial Web Core unit tests cover whitespace, simple Markdown metadata, empty inputs, metadata fallback and static canonical routing. Run npm test from the root using Node.js 22+.

The documentation test checks that relative Markdown file and directory links resolve inside the repository. It is intentionally a simple parser: it does not validate anchors, external URLs, reference-style links or all Markdown syntax. CI is configured to run the suite and synthetic example on Node 22 and 24. Verify the run for each revision separately.

Future project-specific verification includes schema checks, integration and build tests, accessibility, SEO, secret scanning and real browser QA. Record evidence per release. The unit suite is not a full project or repository-security audit.
