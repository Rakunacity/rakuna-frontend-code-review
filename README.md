> **Experimental - in progress**
> Review findings and coverage claims before relying on them. Subagent support depends on your host.

# Rakuna Frontend Code Review

Review frontend changes in React, TypeScript and Next.js projects. Check component behavior, accessibility, CSS, design system usage and public APIs across local changes or a linked pull request. Request fixes separately to run a repair cycle with a follow-up audit. The agent selects relevant checks from 29 built-in checks. Use `review only=documentation` to check setup commands, API examples, environment variables and links, including unchanged guides affected by the diff. Parallel execution depends on the host.

## Install and try it

Upgrading from `rakuna-code-review`? Back up local customizations, replace the old skill folder with `rakuna-frontend-code-review` and use the new slash command below. Existing project profiles keep their original location.

Copy the entire `.github/skills/rakuna-frontend-code-review/` folder into the same location in your project. Preserve any existing customizations. Open the project root in a fresh agent session and try the following request.

```text
/rakuna-frontend-code-review review
Review main...HEAD for regressions only. Use static inspection.
If the skill is unavailable, stop and tell me.
```

Replace `main` with your base branch. To inspect uncommitted work, omit the range. Confirm the session loaded the skill. If discovery fails, check the workspace root and the installed folder name.

## Configure your project

Run `/rakuna-frontend-code-review configure` to select checks or attach your own reviewers. The [offline form](.github/skills/rakuna-frontend-code-review/assets/configure.html) opens locally after download. Use the [full guide](.github/skills/rakuna-frontend-code-review/README.md) for configuration, fixes, audits and profile settings.

## Quick commands · 4.3 RC9

After scope and requirements discovery, run **Critical UI** first when selected and ready. It traces the user's task and recovery paths. In parallel mode it
gets the first available slot alongside other ready reviewers. Focused reviews
keep their selected scope.

The former Frontend role now has three specializations. To review just one,
use the existing check IDs.

| Specialization | Focused command |
|---|---|
| JavaScript & TypeScript | `/rakuna-frontend-code-review review only=javascript,readability,typescript` |
| React & Components | `/rakuna-frontend-code-review review only=react,component-api,nextjs` |
| Async UI & Performance | `/rakuna-frontend-code-review review only=async-ui,performance` |

There are 18 roles covering 29 checks. Each check keeps its ID and settings.
The default review still uses one worker. Its summary gives the observed first
pass and identifies the roles supporting each finding.

Follow the project's approved design system rules first. Without a local preference, compare exact utilities, tokens, existing props and primitives in that order. Scoped CSS and justified inline values are fallbacks. A nearby scale value is a suggestion to verify. The review names the exact alternative and checks its side effects before recommending a change.

For UI changes, the review compares each affected component's actual transitions with its stories and test assertions. Findings identify which states are missing and which source governs each disputed library behavior. This works without trace.

**Independent Review** is the default for local changes and pull requests. A bare `/rakuna-frontend-code-review` starts a read-only local review. One fresh subagent reads the changes and runs all applicable checks in sequence. The calling chat passes the target, constraints and designated requirements, then relays the report. This keeps the author's proposed explanations out of the assignment. The host controls what else the reviewer can see.

If fresh delegation is unavailable, Rakuna stops and asks before a local review. Check the host activity for one worker and no nested launches. For manual separation, start a new chat and choose `solo`. Eight core checks are enabled by default. Other checks follow the affected code and its consumers. A project profile can override check selection.

| Request | Result |
|---|---|
| `/rakuna-frontend-code-review review` | Independent Review with one subagent (default). |
| `/rakuna-frontend-code-review review subagent` | Explicitly request the same schedule. |
| `/rakuna-frontend-code-review review pr <URL>` | One subagent reviews the linked PR without edits. |
| `/rakuna-frontend-code-review review parallel` | Request concurrent reviewers. |
| `/rakuna-frontend-code-review review solo` | One reviewer context, no subagents. Reuse evidence across all applicable checks. |
| `/rakuna-frontend-code-review review solo trace` | Same scope with a private evidence appendix. |
| `/rakuna-frontend-code-review review sequential` | Run reviewers one at a time for this review. For PRs append `sequential` after the URL. |
| `/rakuna-frontend-code-review review trace` | Include a private per-rule evidence and finding-disposition appendix |
| `/rakuna-frontend-code-review review add=team-naming` | Include one extra skill for this run |
| `/rakuna-frontend-code-review review add=team-naming,team-ui` | Include two extra skills |
| `/rakuna-frontend-code-review review skip=naming` | Omit optional naming checks this time |
| `/rakuna-frontend-code-review review replace=naming:team-naming` | Use your naming skill instead of the built-in check |
| `/rakuna-frontend-code-review review subagent only=coverage,testing` | Check test selection, assertions, stale identifiers, mocks and browser journeys with one reviewer. |
| `/rakuna-frontend-code-review review subagent only=design-system` | One fresh worker checks design system usage, controls, type, responsive layouts and breakpoint behavior. No trace by default. |
| `/rakuna-frontend-code-review review only=css,accessibility` | Limit the review to CSS and accessibility, retaining required safeguards |
| `/rakuna-frontend-code-review configure add=team-naming` | Preview a lasting change and confirm before saving |
| `/rakuna-frontend-code-review configure list` | Show the full catalog grouped by topic |

Use `solo` for the current chat, or `sequential` to allow separate reviewers one at a time. For a linked PR use `review pr <URL> solo`. A check requiring a fresh independent reviewer stays blocked under solo. Schedule choices last one review. Solo can reduce duplicated input, but large reviews can exhaust one context. Check actual usage and coverage before drawing conclusions.

The options are Rakuna's chat conventions. The host passes text to the agent. Use a space between options and commas inside a list. Plain English works too, for example “Review only CSS and accessibility.” You can append review options after a PR URL, separated by a space. A URL query is never a command. Unavailable or unapproved skills require clarification or a reported gap.

For graphical editing, request `/rakuna-frontend-code-review configure export`, load the JSON in the offline form and choose **Prepare Copilot message**. The form starts with an example. Review the preview before saving. Ordinary runs never save one-time options.

Before reporting, the reviewer compares the plan with the actual changes, then checks each result against its scope. It retries missing work once per assignment within at most two recovery passes per round. The summary identifies recovered and unresolved checks. Intentional exclusions stay excluded. These are instructions for the agent, so an execution log remains useful for verification.

Check the execution summary for a reason when the reviewer works alone, a short evidence reference for each completed check and the identity and outcome of any extra skill. Ask for “module evidence” in the same session to see the underlying scope, check, result and gaps. These are agent reports. Compare them with tool history when assurance matters.

Review reports separate agent counts, execution order, independence and coverage. A single agent can cover all applicable checks sequentially. Parallelism depends on your host. A repair needs a fresh independent audit before it can be verified.

In subagent and solo, approved extensions run in the reviewing context. Checks requiring their own independent agent stay blocked. Other schedules prefer a fresh agent for custom reviewers, replacements and extensions. Select **Require independent review** to block that assignment if the host cannot provide one. Otherwise a local pass can count toward coverage. A module counts as complete only when all applicable items have supporting evidence. Partial, skipped, blocked and unverified modules remain visible. Host support varies. If an unexpected setup dialog blocks review or the execution summary is missing, treat that run as unverified.

When upgrading, move the previous installation out of skill discovery after preserving local edits. Keep only the new folder active.

## Checking test effectiveness

Coverage maps changed outcomes to the assertions that should catch regressions. Testing traces affected cases from the test script or CI job through discovery, registration and asynchronous completion. It checks stale locators, wrong-record matches, false passes and the distinct value of browser tests. Configuration-only changes can trigger Testing. Both checks reuse suite evidence.

For a focused review use `review only=coverage,testing`. The report distinguishes a product defect, a broken test and missing evidence. Static review cannot confirm a passing run. Existing test permissions still apply.

## Review evidence

Reviewers check previous behavior before classifying older defects. The final report uses one number per finding in a single pass. Ask for the **evidence matrix** to see which reviewers supported each finding and where they disagreed. Multiple passes in one context cannot establish independent agreement. Fresh isolated reviewers can work sequentially.

UI and Storybook state/coverage checks apply even without a test suite. Changes to browser input handling trigger security review in auto mode. Dependency resolution and corporate telemetry have dedicated auto-selected reviewers. Existing configuration files remain compatible; previous selections retain their existing settings and newly introduced IDs inherit Auto.

## Review a pull request

Paste this request into your agent chat, replacing the sample link with the full PR URL.

```text
review pr https://github.com/owner/repository/pull/123
```

This is a natural-language trigger. If the client does not select the skill automatically, explicitly invoke it with the same request.

```text
/rakuna-frontend-code-review review pr https://github.com/owner/repository/pull/123
```

The agent needs read access. If access is missing, provide a sanitized diff, description and base/head revisions. The report stays in chat. No checkout, fixes, publication or approval. The agent uses existing CI evidence and does not run code from the PR.


## Limits

This is an instruction-based workflow. A host may restrict delegation or omit checks. Inspect the reported coverage and verify important findings against source. Review-only mode requests no edits. Use host permissions to enforce read-only access.

## Verification before release

From the repository root run `node .github/skills/rakuna-frontend-code-review/scripts/check-layout.cjs`. Run `node tests/selection.cjs` for the data-contract smoke check. For the real offline picker browser test run `python3 tests/picker.py` with Python Playwright and Chromium installed. Set `CHROMIUM_PATH` if using a separate Chromium executable.

The browser test does not exercise Copilot. Test these cases separately in a disposable project before relying on the workflow.

1. Start a new session without a profile. Invoke a read-only review. Expect immediate review without a picker or writes. Repeat with `only=css,accessibility` and verify the limited scope.
2. Open configure, disable an irrelevant category and add a trusted custom reviewer. Check the preview and confirm. Verify the selection with show-config in a new session.
3. Compare bare invocation, `review` and `review subagent` on the same change. Verify exactly one fresh reviewer with no nested delegation. Check that unavailable delegation prompts before solo. Repeat with `review parallel` for concurrent roles. Repeat with `review sequential` and verify no overlap. Repeat with `review solo trace` and verify zero delegate calls, one reviewer context and the same applicable checks. Check that any conflicting pair of schedules prompts for clarification.
4. Review a matching change. Compare the summary with tool history, including the custom reviewer's actual output. Check a solo run and, if supported, a delegated run.
5. Simulate a missing required reviewer. Expect a named gap and no VERIFIED verdict. Repeat with a clean PR in read-only mode.

## Project materials

[Benchmark prompts, notes and marketing materials](project/README.md)

## Enterprise frontend checks

The workflow now explicitly checks task requirements and undisclosed scope, effective library versions and conflicting sources, justified CSS choices, semantic markup, async UI states, partial component replacement, accessible themes and design-system reuse, Storybook documentation and verification evidence, public migrations, portable dependency resolution and corporate telemetry/error reporting. The telemetry reviewer compares the actual SDK contract with product interaction requirements and approval policy; no fixed vendor or organization is assumed. Supply private requirements and approved links or excerpts in the review request when needed, or configure sources for a workspace. For unresolved material source questions the report uses 🚨. Demonstrated naming concerns use 👺.

Reviewers return rule IDs, affected items, source and observations. Trace gives the private original-to-final finding mapping; the normal review validates these records as well. A trace ID or an agent's claim alone is not proof of execution. Verify against the actual tool history. Test this workflow on a representative project before relying on it.

### Проверка изменений

GitHub Actions проверяет структуру скилла при push и pull request. Локальный запуск: `node .github/skills/rakuna-frontend-code-review/scripts/check-layout.cjs`. При изменении инструкций ревьюера, выбора источников или делегирования проведите парную оценку на приватных сценариях с одинаковой задачей и моделью.
