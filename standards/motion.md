# Motion: basic and enhanced

Define motion in the clickable prototype where it affects understanding or controls, then refine it in the final design. Motion never replaces labels, navigation or feedback.

## Basic: default

Use a small set of reusable motion tokens. Cover feedback for state changes and focus, disclosure and simple transitions. Test interruption, scrolling and keyboard navigation. Prefer simple CSS and avoid layout shifts. Provide a usable reduced-motion version with no loss of content or control.

## Enhanced: opt in

Treat scroll choreography, parallax, path transitions, WebGL or complex timelines as separate proposals. Specify the user or editorial benefit, affected routes, fallback, dependencies and an agreed performance budget. Prototype and get approval from the designer; get client approval when it affects scope or the signed-off experience. Validate reduced motion and keyboard use, plus mobile performance and behavior when the effect is disabled. Skip an effect that cannot meet the approved budget or accessibility checks.

See [W3C guidance on animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html). This rule does not claim compliance by itself.

Try the [dependency-free examples](../examples/motion/README.md) before introducing an animation package.
