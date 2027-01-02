# 2. Catalog and routing

Catalog numbers are stable settings keys for selection by number. For role
names and pass order use the assignment table in orchestration/dispatch.md.
The legacy frontend setting remains a profile default across multiple roles.
The table is metadata. Resolve each file relative to this skill only after selection.
Core rows 1–8 default on. Frontend rows 9–21 and 25 default auto. Rows 22–24 and 26–29 default auto independently of frontend settings.
Use schema 2 checks[id].mode first, then legacy frontend on/off/auto for frontend rows 9–21 and 25 only.

## Auto rules

This file is the only source of selection rules. Use them on every pass, including
repeat reviews and recovery. Apply review options before Auto and never reintroduce an
excluded optional check. For a focused review route only within the requested scope plus
mandatory checks, and report the exclusions.
Start from the diff, including removed callers, adjacent unchanged comments and library
contract changes outside entry files. Include affected unchanged consumers. If
applicability is uncertain, inspect only enough evidence to resolve it. Report N/A with
evidence when absent.

- critical-ui — changes affecting user journeys, including shared validators, styles,
  localized content, API clients, identity, caches, deployment and exports. Identify
  high-impact flows first.
- naming — new or renamed symbols or files and, unless naming.detectNamingDrift is
  false, behavior that changes under an unchanged name. Deduplicate an already assigned
  naming extension by revision and scope.
- public-api — trace changed exports to a package entry point, supported deep import
  or shared consumer. A local export alone does not prove public exposure. If a relevant
  boundary is uncertain, check it without assuming a breaking change.
- telemetry — an introduced or changed operation or interaction covered by existing
  reporting or an indicated event policy, even when no reporter call changed. Inspect
  package metadata, imports, wrapper evidence and relevant nearby code to decide.
- dependencies — any effective manifest, lock, resolver, artifact, workspace, build,
  install or version change, even outside frontend settings.
- testing — changes affecting test discovery, selection, execution or assertions, including
  CI-only and runner configuration changes, shared fixtures, identifiers, page objects
  and affected unchanged suites. Check the effective project setup before inferring
  a test obligation.
- documentation — docs or example edits and any change to install, build, startup,
  public API or behavior, environment, configuration, linked assets or routes. Include
  moves and deletions. Check affected root and package guides even when no documentation
  changed. Apply independently of frontend settings.
- dead-code — also when an old caller disappears without deletions.
- design-system — a changed UI library consumer also selects affected CSS, testing and
  async checks, with resolved versions. Look for the workspace design system when changes
  affect controls, text, styles, grid, viewport or container logic, even without a library
  import or stylesheet diff. Include affected unchanged consumers of theme and version changes.
- browser-css — assess impact even with zero stylesheet changes. Consider stylesheet
  edits, import order, component graph, DOM ancestry, class or attribute changes, portals,
  themes, design system updates, lazy loading, build config and host/remote mount order.
  Include indirect consumers. Skip unrelated logic.

For only=design-system, keep #15 as the sole optional category throughout selection,
handoff, validation and recovery. Default-on rows do not override a focus. Read
related CSS, JS, docs and tests as evidence within #15 without dispatching their
reviewers. Disclose mandatory checks and active bindings separately.

## Modes

- off — skip the category and its bound extensions entirely.
- auto — select only for relevant workspace and impact, including indirect consumers.
- on — include on initial review. Record inapplicability if the technology is absent.
- replace — dispatch only the bound approved reviewer for this category.
- extend — run both the built-in and its bound reviewer as distinct passes under the dispatch policy.

Replace and extend follow category scope. Their active bindings are required.
Never load a replaced built-in, including as silent fallback on failure.
Validate profile structure, workspace, modes and bindings. On invalid or unavailable
requested coverage, identify the gap, skip dependent edits and mark incomplete unless OPEN.
Mandatory project checks still apply independently. Report conflicts explicitly.
Disabling a topic never disables basic scope, change safety or verification duties.
Keep unrelated reviewer bindings separate. For audit-only, use applicable checks on the fix delta.

| # | ID | Name | Applicability | File |
|---|---|---|---|---|
| 1 | requirements | Requirements | criteria or behavior | reviewers/core/requirements.md |
| 2 | correctness | Correctness | logic or data | reviewers/core/correctness.md |
| 3 | errors | Error handling | failure paths | reviewers/core/errors.md |
| 4 | concurrency | Concurrency | async work | reviewers/core/concurrency.md |
| 5 | boundaries | Security boundaries | data or trust boundaries | reviewers/core/boundaries.md |
| 6 | compatibility | Compatibility | public contracts | reviewers/core/compatibility.md |
| 7 | impact | Impact beyond the diff | unchanged callers and downstream contracts | reviewers/core/impact.md |
| 8 | coverage | Test coverage | changed behavior or protection | reviewers/core/coverage.md |
| 9 | javascript | JavaScript | JS or TS | reviewers/frontend/javascript.md |
| 10 | readability | Readability | JS or TS expressions | reviewers/frontend/readability.md |
| 11 | typescript | TypeScript | TS sources | reviewers/frontend/typescript.md |
| 12 | react | React | React components or hooks | reviewers/frontend/react.md |
| 13 | async-ui | Async UI | requests or UI state | reviewers/frontend/async-ui.md |
| 14 | component-api | Component API | props or composition | reviewers/frontend/component-api.md |
| 15 | design-system | Design system | UI library, tokens, controls, layout, typography or responsive logic | reviewers/frontend/design-system.md |
| 16 | accessibility | Accessibility | interactive UI | reviewers/accessibility/index.md |
| 17 | nextjs | Next.js | Next.js workspace and relevant route or rendering | reviewers/frontend/nextjs.md |
| 18 | browser-css | CSS Reviewer & Browser | style impact, DOM, browser or locale | reviewers/css/index.md |
| 19 | security | Security | changes to browser input handling, data flow to requests, rendering of untrusted content or navigation | reviewers/security/index.md |
| 20 | performance | Performance | render or loading cost | reviewers/frontend/performance.md |
| 21 | testing | Testing | UI behavior with or without tests, stories, mocks, test execution, CI selection or E2E | reviewers/frontend/testing.md |
| 22 | dead-code | Dead Code | lost uses, ignored results, configuration, assets, jobs or contracts | reviewers/dead-code/index.md |
| 23 | comments | Comment Quality | changed logic, contracts, documentation or comments | reviewers/comments/index.md |
| 24 | public-api | Library & Public API | package entry points, libraries or shared contracts | reviewers/public-api/index.md |
| 25 | critical-ui | Critical UI Bugs | user flows, text, transactions and recovery | reviewers/critical-ui/index.md |
| 26 | naming | Naming | new names or changed meaning, including contract boundaries | reviewers/naming/index.md |
| 27 | telemetry | Telemetry & Analytics | async operations, error reporting, user interactions, event policy or shared reporting SDK | reviewers/telemetry/index.md |
| 28 | dependencies | Dependency Resolution & Versions | manifests, lockfiles, workspace resolver, package or build changes, local artifacts | reviewers/dependencies/index.md |
| 29 | documentation | Documentation Integrity | docs, examples, commands, public behavior, environment or referenced paths | reviewers/documentation/index.md |
