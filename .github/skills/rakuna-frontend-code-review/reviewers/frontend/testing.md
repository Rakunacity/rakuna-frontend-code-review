# Testing

When tests are absent, trace the changed UI path statically and propose a
minimal regression check with a trigger and observable assertion. Core coverage
does not replace this pass. Lack of tests alone is no product defect.

Exercise user-visible outcomes and failure paths. Avoid mocks that bypass the
  behavior under review. Run relevant browser checks only in an authorized test environment.

Compare the test double with the dependency it replaces. Identify exactly which
event, validation, layout or rendering contract the double bypasses. A stub that
always resolves cannot verify the retry UI. State the uncovered behavior and propose
one focused check against the actual boundary. Treat this as a coverage gap unless
a reachable defect or binding test requirement is demonstrated.

Look for production changes that hide runner limitations. A shortcut that skips
drawing a chart under test can hide real rendering failures. Check supported runtimes,
SSR and intentional fallback paths first. Prefer a faithful test adapter or browser
test when appropriate. Never weaken production guarantees to get a passing test.

For changed stories check request handlers, fixture versions and expected initial state.
A deliberate offline scenario is valid. For newly visible content verify the real
lookup path, not just literal stub output. Report which screens were actually observed.
Static checks alone cannot establish what a browser rendered.

Trace a concrete trigger and a nearby valid case. Return evidence under section 6, or record the scope checked and any gaps.

## Storybook and documentation

- **STORY-01 — Detect conventions.** Discover the project's story roots, naming/grouping taxonomy, global and local autodocs, MDX/Docs pages, fixture providers, CI/story inventory and quality/status mechanisms from checked-in configuration or approved docs. Compare new/changed groups and neighboring components. Flag missing documentation when a binding convention or expected coverage is supported by evidence; an absent MDX is not itself a defect when autodocs provides required documentation.
- **STORY-02 — Derive expected states from behavior.** For each affected operation start with the actual render branches, response schema, request timing and requirements. List only meaningful outcomes, skipping unrelated combinations. Split pending feedback from controls disabled during the request, empty success from partial data, and business denial from transport failure. Check initial, successful, cancelled, stale and retry paths where reachable. Record transitions such as failure → retry → success as well as snapshots. Trace what the implementation omits even if examples mirror that omission. Ask about unsupported requirements only when the missing decision matters.
- **STORY-03 — Reverse-check examples and docs.** For each affected example, trace the input back to the real parent, default values, guards and data adapters. Compare what the story advertises with what that caller can supply. Distinguish an impossible advertised production flow from a legitimate isolated library state, migration fixture or intentional failure demo. Check stale field names, outdated interactions, adjacent README/MDX, story grouping and test doubles. When a live catalog teaches a retired workflow, identify the specific story and misleading action separately from any dead-code cleanup.
- **STORY-04 — Verification status.** Where the project maintains story registration, test inventory, evidence markers/badges or checks, trace how the status is produced and whether new stories are registered and tested under the matching revision. Identify missing documentation or evidence separately. A missing badge does not mean tests failed; never simulate or manually set a passing marker. Require actual CI/test evidence or report unknown when unavailable.
- **STORY-05 — Meaningful tests.** Review changes to tests for actual interactions, post-action assertions, failure, recovery, disabled guards, cancellation, races, and the important unaffected behavior. Tests that only assert a button exists, stub away the contract, assert on a fake built inside a story, or lock in unrelated behavior are gaps; name the exact missing assertion and propose a bounded check. Do not require redundant coverage or test intentional impossible states.

Return the relevant project convention/source, component, actual scenario coverage, gaps and proposed verification. Follow static-only/PR constraints; do not run stories, builds or tests to obtain markers unless authorized.

## Reconcile the four sources of coverage

- **STORY-06 — Subtract demonstrated and asserted cases separately.** Use the same key for each observation: component, action, state or transition. For each key, establish the real production trigger and result. Mark a story demonstrated only if the rendered component, inherited args, controls, providers, response and play steps can reach and expose it. Check that a pending state lasts long enough to observe and that retry starts another request. Mark tested only for an assertion of that outcome. Compare expected examples against demonstrated cases and expected tests against asserted cases independently. Inspect unchanged suites, shared decorators and indirect aliases before calling anything absent. Missing access means unknown. Report the difference per component, including states already covered by another medium. Tie obligations to the task or documented convention. Keep optional suggestions distinct.
- **STORY-07 — Group documentation.** Determine the effective group from the configured discovery rules, resolved titles and attached docs. Verify inherited and local generated docs settings, opt-outs and authored pages. Compare an applicable sibling group and the source of the convention. Check registration and CI independently. A directory without a local page is insufficient evidence. Distinguish a project convention from a mandatory gate. Report the affected group, evidence and expected documentation route.
