# Several reviewer contexts

Use for explicit parallel or sequential reviews and to assign reviewers in fixes and
audits. Skip it in subagent and solo. The orchestrator owns selection, the shared
inventory, validation and the single report.

## Brief each reviewer
Use the task label `🦝 Rakuna · Frontend Code Review` for delegated review work when supported. Keep the actual role in the assignment.

Every reviewer context starts without the skill. Give each one:

- orchestration/evidence.md, its selected guide locations and the selected paths for its assignment;
- the mode restrictions, permission rules from section 4, original requirements, task
  intent, frozen scope, diff and exact revisions;
- the validation fields from section 6 and a neutral list of affected paths and symbols
  per topic. Reviewers extend the list when they discover other affected items.

Avoid leading questions, suspected defects, diagnoses and suggested answers. Inherit mode
restrictions. Specialists return evidence to the orchestrator without starting another run.
Do not expose other reviewers' conclusions until independent submissions are complete.
The orchestrator resolves the actual task requirements or asks the user for the missing
source under section 3 before judging scope. It is the assigned reviewer for local passes.

Give an extension its exact approved skill and resources. Verify it was actually loaded.
If an extension requires edits, apply only separable review instructions or mark unavailable.

## Launch

Dispatch only selected categories and enabled standalone reviewers matching changed files or affected consumers via any workspace-relative when glob (legacy enabled defaults true). Recompute impact
after fixes. Run the full applicable set initially. Bound parallelism by host capacity and available context.

In sequential mode follow table order and wait for each reviewer to finish before starting another.
Keep fresh contexts where required. In parallel mode, launch fresh read-only subagents for the
applicable roles even when the diff fits in one read, subject to host rules.
Use table order for dispatch priority. Give ready Critical UI the first slot. Fill all
remaining slots with ready independent roles before waiting for results. Completion order
is unconstrained. If concurrency is limited, queue remaining roles as slots free up.
Serial launches in fresh contexts still allow independence. Never bypass a host limit by
splitting a prohibited task. Never create extra roles to inflate counts.

Prefer fresh reviewers for distinct roles and each approved custom skill.
For selected built-in browser-css assign a separate read-only CSS reviewer when supported.
Otherwise disclose a sequential pass. Respect off and replace. Extend runs separately.
Reassess on each repair.
If agents are restricted or the host disallows delegation, group compatible roles or apply
selected guides locally in sequence where permitted. Retain a separate result per check
and record the constraint once. Avoid a generic specialists bucket. No minimum agent
count or vote threshold applies.

Treat independent=true as a preference for a fresh context. A binding with
requireIndependent=true or explicit user or host requirement makes it mandatory.
The parallel option alone does not require strict independence or override a binding
that does. If unavailable, mark the independent assignment BLOCKED and report any permitted
local analysis separately. Never count it as an independent review. A fix audit
always requires independence from the writer for verification. An unmet required
independent check prevents a complete verdict.

Collect actual results and preserve their original evidence before validation. Record
accepted, merged, rejected or outside scope for every returned finding under section 6.
Reconcile the union of discoveries. For a trace request collect the per-rule records
described in orchestration/trace.md.

## Attribute combined results

When combining reviews, record a compact internal matrix by finding and reviewer.
Link each entry to returned evidence, including relevant coverage notes. Mark
confirmed (correct mechanism and outcome), partial (unsupported or wrong cause),
contradicted (counterevidence), or unassessed (silent or outside scope). Recheck
partial and conflicting claims against the code. Keep the original attribution
even if you repair the explanation. Record orchestrator additions separately.

Only count distinct independent submissions with confirmed evidence. Do not count
the orchestrator, repeated passes, agreement on symptoms alone or inferred votes.
If original returns or independence cannot be verified, omit consensus claims.
One reproducible trace can establish a defect even without agreement.

## Report several contexts

Add to the execution summary in section 9:

- Agents — distinct subagents launched, completed, failed and pending. Exclude the
  orchestrator. Identify roles and retries separately.
- Execution — require observed overlap for parallel, verified ordering for sequential
  and both for mixed. A background batch alone proves dispatch only.
- Independence — identify fresh independent submissions, shared contexts and any unmet
  independence requirements. Scheduling alone says nothing about this. A permitted local
  fallback counts as coverage but cannot satisfy required independence.
- Agreement — summarize supported confirmations per finding by display number from the
  matrix. Flag disagreements, corrected causes and orchestrator-only items. If
  unavailable, say unknown. Keep detailed attribution on request. Do not infer
  agreement from silence. On request, show the evidence matrix, including
  disagreements, missing results and orchestrator additions.
