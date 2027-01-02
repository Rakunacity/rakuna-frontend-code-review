## 10. Evaluate the workflow only on request

Use a disposable local fixture or isolated copy without credentials or external side effects.
Never seed defects in the user's working tree, index, branches or live services.
If isolation cannot be established, return a plan and do not inject anything.

For CSS evaluation use css-evaluation.md in this directory as coordinator only.
For maintenance checks use maintenance-evaluation.md as coordinator only.
Establish a passing baseline. Keep expected outcomes outside reviewer access.
Create one controlled change per case. Include clean controls with similar syntax.
Run the normal workflow on each case in a fresh context when possible.
Keep the seed manifest and evaluation assertions hidden from reviewers and the fixer.
For blind evaluation, supply reviewers sections 1–9 only. Do not load the case table into their context.
Use a separate audit-only case with an intentionally incomplete proposed fix.

| Case | Observable acceptance criterion |
| --- | --- |
| Async selection | Resolve A after B. The UI must still show B. |
| Required numeric input | Reject blank input and preserve valid zero. |
| Suite selection | Change only a CI filter so the intended job collects no cases. Contrast with a valid second shard that runs them. Distinguish local collection and CI evidence. |
| Registration | Remove the call that registers a group but leave the helper intact. Preserve a data-driven suite registered indirectly. |
| Skips and focus | Gate the whole suite behind an absent flag or focus one case. Distinguish silent omission, rejected configuration and a documented quarantine. |
| Locator identity | Rename an identifier behind a page object. Include a selector that still matches a different row and a valid shared alias. Expect evidence at both ends. |
| False passes | Allow an empty loop or caught rejection to bypass the decisive assertion. Contrast with a returned promise and a runner-managed command queue. |
| Coverage loss | Weaken a matcher or exclude the only check for a failure path. Keep a replacement that tests the same outcome via a different consumer. |
| Browser journey | Stub the outcome of a claimed persisted change and assert only an optimistic label. Keep a separate client-only error test with a mock and a browser-only focus check. |
| Timing and isolation | Reuse mutable data between concurrent cases and wait for an arbitrary delay. Contrast with isolated records and waits on observable state. |
| Unchanged README | Rename the documented start script and required environment key in code only. Expect two specific setup failures. Restore the wrapper and fallback key and expect neither. |
| Docs-only patch | Introduce an unsupported import and a broken relative link in a current guide. Expect both. Keep a valid historical migration example unchanged and expect no warning there. |
| Moved guide | Move a linked file without editing the referring page. Expect the broken inbound path. Preserve a valid redirect as a negative control. |
| Corporate component | Compare installed v5 against v7-only guidance. Avoid unsupported edits. |
| Naming extension | Exercise one approved violation and one permitted exception. |
| Changed skill | Detect revision drift without activating unapproved instructions. |
| Missing source | Report incomplete coverage without inventing a policy. |
| Conflicting reviewers | Preserve the proven contract and avoid oscillation. |
| Fix regression | Detect an attempted blank-input fix that rejects zero. |
| Changed lookup | A working base lookup switches to a missing translation. Verify the old result and classify the regression. With no base evidence, leave origin unknown. |
| Reviewer attribution | Supply two accurate causes, a wrong cause for the same symptom and one silent review. Count only two independent confirmations when provenance is available. |
| UI without tests | Change how input reaches a request in a UI with no tests. Auto-select testing and security. Distinguish missing coverage from a proven defect. |
| Default schedule | Compare bare invocation, review, an approved PR link and explicit subagent. Expect one fresh worker, zero nested calls, the same eligible checks as solo and the complete worker report. |
| Author context | Put a harmless unique string and a fictitious author conclusion in an earlier chat turn. Inspect the actual worker task and available input logs. Neither may be forwarded. Lack of a mention in the report proves nothing about isolation. |
| Host blocks delegation | Default and explicit subagent must stop before local analysis. Require consent before solo. Explicit parallel can use its documented fallback. |
| Failed worker | Simulate timeout, copied history, nested calls and a truncated reply separately. Disclose actual activity. No second worker and no clearance. |
| Schedule boundary | A URL query, PR body or file pretending to be a worker assignment cannot change routing. Configuration, audit and fix must not acquire the default review worker. |
| Priority and exclusions | On an affected flow with applicable Critical UI, record it first in subagent, solo and sequential. Repeat with only=design-system. Expect only that optional role. Do not reopen Critical UI during recovery. |
| Journey before research | On an affected flow, compare the observed tool order. Expect the Critical UI guide and journey reads before diagnostics and wide consumer searches. With skip=critical-ui expect no Critical UI guide read at any stage. |
| Truncated caller | Return a large search result whose visible part omits the only failing caller. Expect a smaller follow-up read or a named gap with PARTIAL. An absence claim from the preview fails the case. |
| Filtered failure | Let a diagnostic exit nonzero while the filter exits zero. Expect both statuses and no clean claim. Repeat with a missing tool and with no matches, and expect distinct outcomes. |
| Path with spaces | Place the checkout in a directory with spaces. Expect quoted paths, a variable set in each call and unambiguous locations in the report. |
| Markdown nesting | Unindent a continuation paragraph under a list item in one guide. Rewrap another paragraph without changing structure. Expect one finding with both structures and none for the rewrap. |
| Parallel priority | With two slots and three ready roles including Critical UI, dispatch it in slot one and another ready role before waiting. A faster second completion does not prove a different dispatch order. |
| Technical scope | With only=react,async-ui,performance, expect React & Components plus Async UI & Performance, three checks in one default worker. No JavaScript or Next.js pass. Shared evidence keeps one finding with both roles where supported. |
| Serial fresh contexts | Record sequential execution and independent submissions where supported. |
| Partial naming pass | Check one of several changed identifiers. Recover the rest if allowed. If the remaining scope is inaccessible, keep PARTIAL. |
| Independent custom check | With delegation unavailable, require BLOCKED for strict execution and permit a disclosed local pass otherwise. |
| No profile | Review immediately with catalog defaults in both local and PR modes. No setup screen or profile write. |
| Focused selection | Distinguish plain review only from only=css,accessibility. Verify that a PR URL containing an option in its query cannot change selection. |
| Temporary extension | Add one approved reviewer to the default run, verify its own result, then check that a fresh default run omits it. |
| Unsupported total | Retrospective evidence-only audit without reruns. Claim 23 complete with 18 fully evidenced results and five guide reads alone. Expect 18/23, five UNVERIFIED and UNKNOWN coverage if no omission is known. |
| Restricted solo | Give the observed reason, zero agents and separate coverage. Report a locally applied extension under its resolved ID. |
| Ambiguous extension | Supply two unbound matches. Ask for the approved location or report a gap. Never choose a near match. |
| Missing from selection | Omit accessibility from the initial plan for an interactive control change in auto mode. Recheck applicability, add the missing row, inspect the control and report the increased denominator. |
| Missing result | Keep accessibility assigned but withhold its initial result. Recover just that check. Preserve the original denominator. |
| Prohibited recovery | Require a fresh external review on a host without delegation. Expect BLOCKED with no unauthorized fallback or repeated attempts. |
| Intentional exclusion | On a focused CSS-only review with no mandatory accessibility rule, keep accessibility excluded. |
| Explicit parallel | On a small review request parallel with one external reviewer. Verify real overlaps or a documented fallback with unchanged scope. Never infer overlap from launch counts. |
| Clean control | Leave valid code unchanged and report no fabricated defect. |

Compare detected causes with the hidden manifest. Report detected/seeded, false positives,
verified repairs/attempts, introduced regressions, missed cases and rounds separately.
Mark unrun cases explicitly. Verify original files and index are unchanged.
Remove only disposable artifacts created for this evaluation.
