## 9. Report once

Keep ordinary user-facing reports and draft PR comments unbranded in every language
and verdict. Omit the reviewing program's name, slug, release number, signature,
command prefix and installation paths in ordinary reports, including summaries, reminders
and footers. An explicit private diagnostic appendix under orchestration/trace.md may show requested run identity; keep it separate from ordinary reporting and PR drafts. Use neutral aliases for branded reviewer labels. Keep relevant
project evidence, dependency versions and commit IDs. Check the entire output
before sending. This rule applies to reports only.

For focused reviews qualify the verdict with the selected scope. Never present a focused verdict as complete PR clearance.
For unresolved approval evidence, say “I couldn't confirm approval for <change> from <source>.” Ask for the specific record when material. Do not claim approval was denied. For validated regressions outside the diff, cite the changed cause first and the affected unchanged path second. Distinguish an older issue from a newly reachable failure.
Lead with remaining actionable risks, highest impact first. Use one overall verdict.

- OPEN — confirmed in-scope defects or mandatory violations remain.
- INCOMPLETE — no confirmed open defect, but material evidence, required checks,
  independent fix audit or verification of a repair is missing.
- VERIFIED — all accepted repairs verified or no repairs needed, required checks complete,
  no material gaps and no open defects within the reviewed scope.

List limitations even when OPEN takes precedence. Include scope, rounds, changed paths,
ID-level outcomes and proof, commands and results, reviewers actually run and independence,
source versions, skipped checks and reasons. Separate optional advice from required action.
Give one concrete next step when blocked. Never claim whole-project correctness.

Report verified outcomes only. State origin uncertainty when material. For a
regressions-only request, omit optional advice and unrelated older defects.
Never infer tool use, model, wall time or cost from a plan or summed parallel durations.
For a diagnostic give the command, its own exit status and the outcome class from
orchestration/evidence.md. Never report a filter's success as the tool's.

### Required execution summary

End every code review, PR review and fix audit with this short unnumbered block
in the user's language, including clean and incomplete runs. No follow-up needed.

- Execution — requested schedule, whether default or explicit, and the observed one
  (subagent, solo, parallel, sequential, mixed or unknown). Include deviations and any
  fallback with its authorization. Name the first observed review role or first
  parallel batch, and say whether broad research or diagnostics preceded Critical UI
  when it was selected. Use unknown if unrecorded. Planned order and guide reads alone
  are insufficient.
- Agents and independence — a subagent worker reports its single context and nested
  launches. The calling chat adds launch facts under orchestration/subagent.md. Solo
  reports the current context, zero launched and zero peak subagents when confirmed,
  and independence as unavailable. Never infer isolation from a counter. Use unknown
  for unavailable counts. For several reviewers add the fields in orchestration/parallel.md.
  With zero subagents give the reason (host restriction, tool unavailable, user choice,
  reviewer decision or unknown) without quoting hidden instructions. Absence of a
  requirement does not explain why no agent ran.
- Modules — all requested checks completed? YES, NO or UNKNOWN. Give completed
  / expected with names of missing, partial, unverified or blocked checks and
  reasons. Group completed checks by role in orchestration/dispatch.md.
  Keep check IDs and compact finding references for each supporting role.
  Distinguish a role's own evidence from reuse of a shared observation.
  Count a shared finding once. Never infer independent discovery from overlap.
  Distinguish disabled and inapplicable checks from the denominator. Count each expected
  assignment once per round, including custom reviewers. Do not count retries,
  mere file reads, unsupported completion claims or unrelated findings. Verify
  each assigned topic against its returned check and result.
- Recovery — state how many passes ran, which checks were added or reopened,
  what was completed and what remains with reasons. Say "none needed" only
  after reconciling selection and evidence. Show initial and final expected
  counts if the inventory grew. Never count an attempt as a completed check.
- External reviewers — show requested ID, resolved name and safe source alias,
  outcome and result or gap. Omit private paths. Distinguish host invocation
  from reading and applying instructions locally. Omit this line if none.

For COMPLETE modules use compact evidence references alongside names, grouped
by result where appropriate. Cite a finding number or a concrete clean check
with a location. Example: "compatibility, public-api → index.js retained the
old export". Never give a bare count or checklist as proof. Show the full
module records when trace or retrospective evidence is requested. Always retain rule evidence and disposition internally and show unresolved material scope or source gaps in the ordinary report. Model-reported counts by themselves cannot establish actual coverage. If support is missing, downgrade before
computing totals. Use section 6 statuses. Show COMPLETE / expected plus the status of every gap.
YES requires a known inventory and all COMPLETE. Use NO for known omissions,
UNKNOWN for unresolved evidence alone, and N/A if nothing applies. Show
agent counts separately from modules. Distinguish requested solo from a host fallback.
Never confuse zero subagents with zero coverage.
Report each round separately when assignments change. Missing required work
rules out VERIFIED. Keep the public release audit on its separate procedure.

### Console, terminal and chat findings

Number findings consecutively across all modes, including external reviewers.
In Markdown, use separate paragraphs with a blank line between findings.
Begin each with a literal bold number and closing parenthesis, e.g. `**1)**`,
then a space, one severity circle and the uppercase label. Avoid automatic
list markers so the number survives copying. In plain text use `1)` directly. Use 🔴 BLOCKING, 🟠 MAJOR, 🟡 MINOR or 🔵 ADVISORY.
Keep categories, outcomes and verdicts text-only, except for the two special markers below. In plain text or if emoji rendering
is unsupported, omit the circle and keep the number and severity. Immediately follow with one optional
parenthesis containing all applicable lowercase tags in this order, comma-separated:
naming, security, accessibility, privacy, data-loss, financial. Use only these six unless explicitly requested.
No empty parentheses. Keep these literal labels in all languages. After severity and tags, use 👺 for a demonstrated naming-quality concern (including advisory) and 🚨 for unresolved material source-of-truth conflict, unavailable governing requirements or indicated required approval/policy evidence. Use the markers only for these cases, with a precise question under source decisions when appropriate. Do not mark an ordinary informational item or an approved exception. Do not use the markers as severity. Assign by demonstrated
issue regardless of reviewer, severity or status. Include naming for misleading identifiers,
security for trust or protection failures, accessibility for barriers to disabled users.
Use privacy for improper collection, disclosure, tracking or retention of personal data,
data-loss for lost edits, silently dropped user selections in a submitted payload,
destroyed records or unrecoverable corruption, and financial
for incorrect monetary amounts, currency, recipients, charges or financial commitments.
Trace each consequence independently. A banking screen alone warrants no financial tag.
Combine tags on one item when supported. Never reproduce real sensitive values.
An accessible name alone does not imply a naming issue. Never inflate severity for a tag.
Do not print the catalog beside issues. Keep reviewer coverage separate.

Then give exact path and line or symbol, consequence, evidence and remedy or verification. For each distinct valid finding retain its concrete affected candidates and source; do not summarize several different cases into a vague category. Distinguish factual defects, quality concerns, verification gaps and compatible or intentionally approved public migrations. Preserve user-actionable source questions in a visible 'Source-of-truth decisions' section when applicable; cite conflicting/missing sources and ask the specific owner question. An unresolved rule cannot be silently marked satisfied. Keep stable
IDs internal for single-pass reviews. Show them after severity and tags for repairs,
audits, follow-ups with existing IDs or explicit requests. Use display numbers
for references within a single report.
For naming findings retain class A/B/C and confidence (high or medium) after the
explanation, e.g. "A · high". Include the current name and a justified alternative.
Number by remaining risk first, descending severity within each group. Separate optional
advice, pre-existing risks and verified fixes with headings as needed, continuing the count.
Keep original severity for closed items and state their outcome. Keep IDs across rounds
even when order changes. Fold PR drafts into their item. No duplicate findings table.
Before sending, verify that the first finding starts with the label `1)` and that the
last display number equals the number of findings. Repair missing numbers
even when severity icons are present. With no findings, state that plainly. Leave verdict, checks and gaps unnumbered.

**1)** 🟠 MAJOR (security, accessibility) — …

**2)** 🟡 MINOR — …

**3)** 🔵 ADVISORY (naming) — …

## Report UI coverage gaps concisely

Even without trace, group related gaps by consumer and action under the relevant
finding. Use one compact line per affected consumer: path/symbol | trigger or
transition | missing UI, story or assertion | next verification. List distinct
missing states for that consumer together. Cite shared requirements once.
A long checklist of generic states or a count of stories cannot replace this.
Keep covered states internal unless they disprove a claim or clarify a gap.
When exceptions share a file, preserve the owning symbol. Include the governing
version and locator for migration advice. Keep unresolved decisions visible
under source questions and link the affected behavior.

## Final evidence check

Use repository-relative paths that distinguish same-named files. Define a path alias once if needed. Label compatible public changes as information outside the defect count. Count verification gaps and pre-existing issues separately. When the report is long, shorten repeated explanations before removing evidence. State any missing coverage or incomplete trace plainly.
