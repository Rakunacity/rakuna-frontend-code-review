# Reuse an existing style contract

Shared by the selected CSS and Design system passes. Run once per affected consumer in
a shared context. Keep the search within the requested scope. For independent passes
reconcile evidence by element, state and property before reporting.

- **DS-08 — Find equivalent implementations.**

Inspect added or changed declarations in CSS, modules, preprocessors, CSS-in-JS,
JSX style objects, arbitrary utility literals, and affected existing consumers.
Split shorthands and mixed static/dynamic objects. Identify the intent (inset,
outer margin, sibling gap, free space, typography, positioning, etc.).
Follow actual imports, compiled or generated utilities, tokens, component props,
wrappers and primitives for this consumer's resolved release. Include unchanged
stylesheets and the project theme. Cache this lookup per version and scope.

Follow the applicable project and system preference first, including prop-first
or recipe-first contracts. When no priority is specified, use the first
**available, approved and behavior-preserving** option below.
Respect explicit requirements and documented exceptions. Do not churn correct
usage already using a supported system API solely to move up this list.

1. Atomic utility or a minimal combination of existing utilities. Require a real,
   emitted class or a proven generation path. Look for single-property rules
   such as position: fixed as well as spacing and type. A new arbitrary literal is no reuse.
2. Semantic or scale token for that property. Name its exact reference and the
   approved way to consume it in the existing style, recipe or theme context.
   Prefer a token-aware prop when it is the supported token binding. Do not
   introduce a new local rule or raw inline style just to reference a token when
   the existing component exposes a direct equivalent.
3. A supported prop on the existing component. Specify the key and value, unit
   and resolved scale. Inspect padding, margin, fontSize, spacing and gap
   equivalents. Check forwarding and whether it controls the correct slot.
4. A supported layout or typography primitive. Verify DOM, wrappers, child
   selectors, roles, direction, wrapping, alignment and accessible order.
   Compare a Space group, a flexible Spacer and a Text primitive only when
   the local API actually supports them. Fixed gaps, free space and padding
   do different jobs.
5. A scoped local class or existing project recipe for a stable uncovered need.
6. Inline only for a justified remainder, e.g. live geometry or a required
   integration API. Keep the dynamic value and extract unrelated constants.

Prove equivalent axes, sides, signs, layout, specificity, layers, breakpoints,
RTL, density, theme and encapsulation where relevant. Compare extra effects such
as line height, margins, z-index and direct-child structure. A matching number
alone is insufficient. Never suggest importing another library for a single rule.

- **DS-09 — Look for near values.**

For fixed spacing and font sizes outside the applicable scale, compare like units
under the actual theme. Resolve aliases, root size and density first. Never assume
a default rem or scale. Consider a 1–3 CSS px difference in either direction only
after checking all exact system options. State both values, signed delta
(actual minus candidate) and relevant source. Resolve semantic purpose before
numeric distance. If tied and ambiguous, ask which is intended. Never round to
a convenient value automatically. Do not approximate unrelated values such as
border widths, offsets, z-index, percentages or a required optical correction.
An optional approximation is advisory and needs confirmation before editing.
Honor mandated geometry, accessible target size and approved exceptions.

- **DS-10 — Validate the recommendation.**

For each distinct instance give path and line, current declaration, exact class,
token, prop or component invocation, governing source and effect. Explain a
higher-ranked lookalike only when its rejection matters. If the catalog, active
version or unit conversion is unknown, identify the missing evidence and ask
for the governing source when necessary. Do not invent a replacement or claim
the system lacks one. A generic "use classes" cannot close an identified match.
Retain existing hooks and unrelated declarations. Check all uses before removing
a duplicate class. Treat reuse as maintainability unless a policy or observed
consequence justifies higher severity. Merge overlapping comments into one fix.
