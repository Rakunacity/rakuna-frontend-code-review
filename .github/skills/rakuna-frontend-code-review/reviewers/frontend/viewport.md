# Breakpoint behavior and subscribers

Trace changed helpers, hooks, contexts, stores, event buses, resize listeners,
matchMedia, observers and system hooks through actual consumers. Check unchanged
helpers affected by a theme, provider or version change. Compare the governing
contract with rendered CSS and JS at startup and across transitions in both
directions. Use static reasoning under static-only constraints.

- **DS-19 — Duplicate hook.** If a local hook just reimplements an available theme-aware query, name the equivalent call. Keep useful adapters, shared policies or extra behavior that the system cannot provide.
- **DS-20 — Duplicate publisher.** Follow subscribers before suggesting removal. Prefer CSS for presentation, a supported system query or MediaQueryList change event for crossing a threshold. Exact geometry, canvas sizing, external consumers and shared stores can justify custom notifications. If equivalent support is proven but purpose is unclear, ask one nonblocking question as ADVISORY. Do not label justified subscriptions defects.
- **DS-21 — Theme disagreement.** Resolve effective names and values per consumer from the active provider, CSS build and overrides. Compare JS constants, derived maps and default branches with those values. Give a witness width, both outcomes and the affected action. Avoid importing another package's defaults.
- **DS-22 — Missing states.** Derive required distinctions from the API contract and callers. Check missing, extra, renamed and custom keys, initial state and fallback. A binary mobile query need not expose the whole scale.
- **DS-23 — Stale version.** Compare pre/post migration thresholds, aliases and helper semantics. Verify intentional overrides before attributing drift to an upgrade.
- **DS-24 — Boundary operators.** At each relevant threshold compare equality, just below and just above. Check inclusive/exclusive helpers, step subtraction, rounding, units, scrollbar differences and the measurement source.
- **DS-25 — Holes and overlaps.** Test intervals between all actual and expected edges, including fractional CSS widths when representable. Trace precedence and fallback. Multiple true minimum-width flags are normal unless the contract requires one active band.
- **DS-26 — Multiple deliveries.** Trace entering and leaving adjacent queries, repeated initialization, fast jumps and subscriber side effects. Count logical deliveries after guards. Two underlying events alone do not prove duplicate effects.
- **DS-27 — Redundant updates.** Follow same-band resizing to actual state writes, renders or expensive work. Account for equality checks, batching and throttling. Avoid unsupported performance claims.
- **DS-28 — Lifetime.** Verify stable callback identity, capture options, cleanup on dependency changes and unmount, observer disconnect, stale timers and last-subscriber teardown. Respect documented app-lifetime ownership.
- **DS-29 — Initial render.** Check server reachability, browser globals, first snapshot, hydration consistency and updates after mounting. Honor client-only boundaries, supplied SSR matchers and stable fallbacks.
- **DS-30 — Observed target.** Trace the actual window, iframe, element or visual viewport being measured. Check a container-only resize with constant window width. Pair with DS-17 when the fix is shared.

Report an evidenced defect at its actual impact. Use nonblocking ADVISORY for
pure duplication. Preserve behavior when suggesting a replacement. Do not
automatically rewrite listeners, change thresholds or delete subscriber contracts.
