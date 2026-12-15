# Evidence-based Design Quality Review

Run an audit only within the requested scope. Define the precise candidate, design source, URL, target viewport, state and whether corrections are authorized.

Inspect actual rendered pages for spacing, color, typography, iconography, content, composition, imagery, detail, and motion. For each issue record element, expected behavior, observation, user impact, severity, proposed minimal correction and evidence. Separate functional defects from aesthetic preferences. Brand intent and approved design take priority over generic heuristics. Never invent social proof or business facts.

Review keyboard focus, touch targets, readable text, contrast, reduced motion and responsive reflow. If the browser is inaccessible, mark runtime verification NOT RUN; if the design is inaccessible, mark DESIGN UNVERIFIED. Do not claim equivalence based on HTML or a reconstructed preview.

A client demonstration, local QA and production release are separate decisions. For authorized corrections, recheck affected states and document the result. See the [release gate](release-and-security.md).
