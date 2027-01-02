# Review options

Start with [the quick guide](README.md). Use these options when you need more control.

## Choose how to run

| After `review` | Behavior |
|---|---|
| `subagent` | Default. One fresh reviewer does all selected checks. |
| `solo` | Stay in the current conversation. Useful when delegation is unavailable. |
| `parallel` | Split work across concurrent reviewers where supported. |
| `sequential` | Run separate reviewers one at a time. |
| `trace` | Include private evidence for each rule. Keep this appendix out of PR comments. |

Choose one schedule. Multiple reviewers can increase cost. Combine a schedule with a topic filter or a trace.

```text
/rakuna-frontend-code-review review solo only=coverage,testing trace
```

A focused result covers the requested topics only. See [all 29 checks](configuration/catalog.md) and [option syntax](configuration/options.md).

## Review changes outside the diff

Use `/rakuna-change-impact main...HEAD` for an independent static inspection of affected consumers. If only the main skill is installed, use `/rakuna-frontend-code-review review only=impact main...HEAD`. Full reviews include impact by default.

## Configure a project

Run `/rakuna-frontend-code-review configure` to preview changes. You can also open [the offline picker](assets/configure.html) locally, import the exported selection and download your edits. Use `configure import` in chat to apply the selection. The browser does not write to your project.

For one review, use `add=team-ui` to include a trusted reviewer or `skip=naming` to omit optional naming checks. Use `replace=naming:team-naming` to substitute a team skill. Mandatory rules still apply.

## Tests and edits

Local review keeps the checkout unchanged. Trusted checks can run with isolated temporary output when allowed. Ask for static inspection to skip execution. The explicit test policy requires separate permission to run or change tests. Linked PR reviews are always static.

Only request `fix` for a local checkout you want changed. State the allowed paths and acceptance criteria. Inspect the resulting diff and audit findings before committing.

## Troubleshooting

- Missing command — check the installed folder contains SKILL.md directly, then open a fresh chat.
- Missing PR access — provide a sanitized diff and the base and head revisions.
- Unexpected result — request the evidence for the existing report before paying for another review.
