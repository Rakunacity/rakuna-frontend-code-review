## 4. Plan checks and dispatch

### Order of work

1. Establish the minimal scope: revisions, changed paths and the complete diff.
2. Select checks from the diff, metadata, the resolved profile and
   configuration/catalog.md. Leave a row that needs research pending and settle it in
   the pass that gathers that evidence.
3. Locate the task requirements and record missing sources. Resolve versions and
   library policy later, when a pass needs them.
4. If Critical UI is selected and ready, open reviewers/critical-ui/index.md and the
   guides it triggers. Trace the affected user journey through to its outcome and recovery.
   Read only what this journey needs.
5. Then trace the remaining consumers, resolve versions, and run the other selected
   roles in table order.
6. Run permitted diagnostics after the Critical UI pass.

Listing Critical UI first in a plan does not satisfy step 4. The journey analysis itself
comes before broad technical research and diagnostics.
When only, skip, off or inapplicability excludes Critical UI, do not open its guides at
any stage, including recovery. Start with the first selected role. A replacement takes
its slot. If evidence or a prerequisite is unavailable, record why, continue with ready
work and return to the pass when it becomes available.
Record the first pass or first parallel batch actually observed, and any broad research
or diagnostics that preceded Critical UI. Explain each deviation.

### Permission to execute

Apply testPolicy across reviewers, fixes and audits. Default "standard" respects
existing scope and trust limits. Under "explicit", require a direct user request
for each action type (running tests or changing tests, fixtures, snapshots or test
configuration). A general request to verify or fix does not grant either. Read-only
inspection remains available. Prevent indirect runs and writes through other tools.
Invalid policy means explicit until resolved. Report skipped verification and apply
section 9. No setting overrides mode restrictions or stricter project instructions.

Before any local execution, including audit and optional tools, verify trust in the runner
and all reachable setup, plugins, loaders, configurations, hooks and project code.
If uncertain, require approved isolation without credentials, network or writes outside
a disposable copy. Otherwise skip and report any missing evidence. PR mode never executes.
Knip and API Extractor are optional corroboration. Always perform independent checks.
Prefer existing revision-matched reports. Only use installed, approved read-only
commands with verified inputs and no persistent outputs. Never install, download,
auto-fix, change dependencies, update snapshots or regenerate official reports.
Tool absence alone is not a gap. Report actual limits of evidence.

Inspect project scripts before use. Prefer trusted local tools with scoped, non-writing flags.
Avoid arbitrary lifecycle scripts, package downloads, external services and real transactions.
When permitted by the test policy in local modes, run applicable lint, type checks and targeted tests when feasible. In fix mode run them before changes.
For local read-only review, try non-writing flags first. When permitted, run a focused test or minimal counterexample in a disposable isolated workspace outside the target with matching uncommitted inputs and installed dependencies. Redirect temporary output, home, caches and build info there. No credentials, network, persistent writes, shared writable dependencies or changes to the target. Clean only this run's temporary files. A temporary directory alone is not isolation for untrusted code. If confinement or input parity is uncertain, skip the affected execution and explain. Prefer checking the actual failure and an adjacent passing case. Label stubs and hypothetical inputs. Never infer production reachability from a stub.
Check the initial and final working state. Report unexpected changes without reverting user work. Type checking blocked by dependency parse errors is inconclusive even when no source errors are printed.
Follow orchestration/evidence.md for statuses, compatibility and reuse of results.

### Single-context execution

For the subagent worker and solo. One reviewer context performs the entire review.
This overrides every preference for separate reviewers. Do not spawn, delegate,
use agent-backed exploration, or ask another session to run a check. Normal permitted
file and Git tools remain available. Do not fall back to delegation on a large diff.

1. Use the table below as a checklist of applicable passes. Do not simulate separate people.
2. Keep one in-memory inventory of revisions, paths, sources, and evidence references.
   Testing reuses the consumers and transitions of earlier passes when available.
   Load selected guides and triggered subguides only as needed. Reference the
   same observation across passes on the same snapshot. Record distinct rule
   and candidate outcomes without copying the diff or generating role reports.
3. Apply approved extensions locally only when their instructions and permissions
   allow this. For mandatory independence, including requireIndependent=true, or
   a delegate-only binding, mark the affected assignment BLOCKED and continue other
   checks. Do not substitute a replaced built-in. A preference for independence alone
   permits a local pass. Never count local work as independent verification.
4. Reconcile cross-module gaps and challenge findings in this context under section 6.
   Keep recovery local. When context limits prevent finishing, report remaining IDs
   and paths with their actual status. Use the normal verdict rules and one report.
   Complete coverage in one context is valid unless independence is required. It never
   proves independence.

For parallel and sequential schedules, fixes and audits, assign reviewers under
orchestration/parallel.md instead.

### Affected UI inventory

Inventory affected items from the specified revisions. Use changed exports, removals,
changed behavior and supported entry points to find affected unchanged consumers within
allowed scope. For replacements include both paths.

For selected UI checks, identify consumers by file and symbol, including children
behind wrappers, multiple components in one file and affected unchanged callers.
Record distinct actions, render branches, response variants and relevant package
versions. Include the previous entry when a flow is replaced. Use stable references
to existing observations. Extend this one inventory as each pass proceeds. When testing
is selected alone, infer reachable outcomes from the relevant implementation within scope.
Do not turn this step into a separate reviewer, a full-tree scan or a second report.

Start an in-memory checklist keyed by round and assignment. Account for all
catalog IDs using metadata only, plus mandatory checks and requested or matching
extensions. Record exclusions and reasons separately. For each expected row
record scope, triggered guides and owner. Freeze this initial selection.
Mark rows as results arrive. Retain launch, outcome, timing evidence, actual
guide reads and attempts. An assigned task stays open until supported.

### Assign work under host limits

Filter the table by resolved check IDs in configuration/catalog.md. Preserve
row order and omit empty roles. Keep selected replacements in their check's
slot and respect extensions. A role groups checks and grants no extra scope.

| Role | Checks |
|---|---|
| Critical UI | 25 |
| Core | 1, 2, 3, 4 |
| Architecture | 5, 6, 7 |
| JavaScript & TypeScript | 9, 10, 11 |
| React & Components | 12, 14, 17 |
| Async UI & Performance | 13, 20 |
| Design System | 15 |
| Testing | 8, 21 |
| Accessibility | 16 |
| CSS | 18 |
| Security | 19 |
| Dead Code | 22 |
| Comments | 23 |
| Public API | 24 |
| Naming | 26 |
| Telemetry | 27 |
| Dependencies | 28 |
| Documentation | 29 |

Documentation owns guide accuracy and reverse checks of unchanged READMEs, Coverage owns behavior-to-assertion gaps, Testing owns test discovery, execution, assertions, end-to-end value, story reachability and Storybook docs, React & Components owns rendering and component contracts, Async UI & Performance owns operation states and runtime cost, JavaScript & TypeScript owns language and type safety, Dead Code owns retention paths, and Design System owns version-specific recommendations. Cross-check their results after the selected passes finish.

## 5. Review the change

Only the assigned reviewer opens the matching check files, on demand. The selected CSS
reviewer opens reviewers/css/index.md first. Never bulk-read references or preload
inactive bodies. The offline form and this skill's own README are user resources,
outside review context.
Verify version-specific rules before applying them. Keep pre-existing problems separate.
Keep independent analysis moving while awaiting a missing source. Report missing files
as coverage gaps. Never drop a topic solely due to diff size. Send missing or failed
results to section 6 for bounded recovery. No extra retries outside that budget.
