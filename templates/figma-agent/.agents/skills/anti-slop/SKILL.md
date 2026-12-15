---
name: anti-slop
description: Check an assembled Figma screen against the approved component map, tokens, pattern and content.
---

# Screen Consistency Check

1. Inspect frame metadata. Verify blocks are instances of mapped components; identify detached instances and elements drawn over them.
2. Compare colors, spacing and text styles with `ds/tokens.md`; verify the approved font is used.
3. Compare block order with `ds/patterns.md`, then check each applicable rule in `ds/playbook.md`.
4. Check copy for invented promises, exclamation marks and emoji, following the source workspace's rule. Use clearly synthetic examples when real values are unavailable; do not invent real names, amounts or product facts.
5. Correct findings only within the authorized scope, capture an updated screenshot and list each correction. Record a recurring issue as a playbook rule when appropriate. If modification or screenshot capabilities are unavailable, report the findings and mark the corresponding checks as not completed.
