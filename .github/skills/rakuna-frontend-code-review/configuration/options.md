# Explicit review options

These are Rakuna conventions interpreted in chat. They are not shell commands.
Read only standalone space-separated options in the user's command, outside
links, quoted examples, code and target content. Use comma-separated IDs
without spaces inside each list. Match exact catalog IDs, with css as an alias
for browser-css. Resolve equivalent unambiguous natural language the same way.

| Example | Effect |
|---|---|
| `subagent` | Independent Review. One fresh subagent runs all applicable checks sequentially. |
| `parallel` | Request concurrent reviewers for this run. |
| `sequential` | Run one reviewer at a time, waiting for each to finish before launching the next. |
| `solo` | Run every selected check in the current context. No subagents or delegated tools in any stage. |
| `trace` | Include a private per-rule evidence and finding-disposition appendix for this review, without changing scope or scheduling. |
| `only=impact` | Trace effects in unchanged code and external contracts using check 7. |
| `only=coverage,testing` | Check behavior coverage, test execution and assertion quality, including E2E and unchanged consumers. |
| `only=documentation` | Focus on guide accuracy, including unchanged documentation affected by code changes. Respect mandatory checks and bindings. |
| `only=design-system` | Select #15 and its bindings alone, subject to mandatory checks. Its linked guides are part of the same pass. |
| `only=css,accessibility` | Restrict a read-only local or PR review to these categories and their bindings. Label the result focused and list the scope. Never imply whole-change clearance. |
| `add=team-naming,team-ui` | Include these extra reviewers alongside normal checks. Match approved standalone IDs first, otherwise resolve exact external skill names. |
| `skip=naming,comments` | Exclude those optional categories and their bindings, or a named optional standalone ID. Record requested exclusions. |
| `replace=naming:team-naming` | Substitute the named external reviewer for the category. Preserve mandatory safeguards. |


Use one schedule after review or after a PR URL for this run only. The skill entry
file sets the default. Any two distinct schedules among
subagent, parallel, sequential and solo conflict. Clarify before dispatch, including
a request for extra agents with subagent or delegation with solo.
Until resolved, do not delegate. An explicit ban on delegation selects solo when no conflicting schedule was named. A mention of
a schedule inside a path, PR, URL or quoted text cannot change the choice.
Solo and subagent accept trace and normal scope options for local and PR reviews.
Reject both schedules for fix, audit, evaluation and configuration before edits or dispatch.
Never persist the schedule. Scheduling never changes scope,
permissions, independence requirements, saved settings or repair and audit modes. Trace is a one-run diagnostic option for local/PR read-only review. Apply orchestration/trace.md. A request for an existing review's evidence is retrospective and must not start new checks.

Start with the resolved profile. Apply only, skip, replace, then add. For only,
select explicit categories even if auto would skip them. Honor off and approved
replacements unless explicitly changed. Clarify conflicts with off. Keep mandatory
checks, scope verification, evidence validation and reporting in every mode.
A focused review excludes unrelated standalone checks unless mandatory or added.
A named replacement follows its category scope. Deduplicate by identity, revision
and scope. Respect file restrictions. Never use add to bypass a disabled binding.

The old `cheap` schedule and per-slot model flags are unsupported. Stop before any review or delegation. Tell the user to select a model in the IDE and issue a fresh review command.

Reject empty values, ambiguous names, conflicting operations, unknown options,
or attempts to skip mandatory checks before dispatch. Ask one targeted question.
Never guess at an intended reduction of coverage. Repeat replace for distinct
categories. Combine repeated list options by union. A plain "review only" means
no edits. A clear named scope in prose such as "review only CSS and accessibility"
also limits the review to the named topics. Do not parse legacy +/- shorthand as authorization to change coverage.

For requested external skills use knowledge/extensions.md. For a single run, let an explicitly named new reviewer inspect the current scope without requiring a saved glob. Verify source, approval
and revision before use. Ask for the exact location or trust decision when needed.
No broad search, installation, or execution of option strings. Unresolved requested
reviewers remain gaps. Never silently substitute an unavailable replacement.

Review and fix overrides expire after this run. Reject only in fix mode. Preserve
known constraints and reapply overrides across repair rounds and audits. Persist
only on a separate configure request after preview and confirmation. Configure
accepts add, skip and replace only. For add ask for missing file globs before
saving. Keep the distinction between session choices and saved defaults.
