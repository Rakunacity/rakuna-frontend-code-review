# Responsive layout and migration

Use one comparison per layout. Read the resolved consumer's theme, configured
units, emitted utilities, component API and local layout requirements. Include
base, intermediate and wide states, every change point and the ranges between
them. Identify viewport, container, orientation, print and other conditions
separately. Check CSS, responsive objects and arrays, style recipes and JS.

- **DS-12 — Repeated responsive utilities.** For custom rules and media queries compare the entire property sequence with available responsive classes, tokens or mixins. Show the base and each override. Check generated variants, inheritance, shorthand resets, logical sides, specificity and source order.
- **DS-13 — Responsive component API.** Compare manual changes of spacing, size, direction, visibility or type with supported responsive props on the existing component. Verify scale, omitted keys, array indices, fallback behavior and forwarding to the correct slot.
- **DS-14 — Reconstructed grid.** Inspect percentages, calc, flex wrapping, offsets, nth-child tricks, manual row breaks and repeated grid templates. Compare with available grid classes, columns, spans, gutters and auto-fit primitives. Prove column counts, gaps, track minimums, wrapping, incomplete rows, exceptions, order and DOM semantics. A fixed column count cannot substitute for content-driven auto-fit by default.
- **DS-15 — Local thresholds.** Compare literal media widths and generated queries with active named breakpoints. Flag exact duplication when an equivalent supported API exists. For drift show where actual and intended behavior diverge. Check rem against the initial font size for media queries, theme overrides and fractional boundaries. Do not assume a universal pixel value for a named breakpoint.
- **DS-16 — Rigid spacing.** Check constrained layouts, outer insets and minimum content width against supported sizes. Give a width, box model and demonstrated failure or explicit responsive requirement. A fixed margin alone, especially within a control, merits no finding. A possible visual issue without sufficient geometry is at most a specific verification gap.
- **DS-17 — Reference box.** Determine whether the contract follows the viewport or available space. Consider panels, dialogs, embeds and sidebars. Compare at the same viewport with different container widths. Use supported container queries or element observation only if they serve the intended behavior.
- **DS-18 — Obsolete workaround.** Compare the old and new resolved APIs and migration notes. Check changed dependencies even when consumer code was untouched. Distinguish an upgrade-induced failure from a now-available simplification. Preserve supported older targets and documented compatibility paths. Do not report unrelated legacy debt as introduced.

For a safe reuse suggestion give the exact API and equivalent ranges. For a
regression identify the failing interval and affected consumer. Never equate a
nearby breakpoint or a changed grid with a safe mechanical edit.
