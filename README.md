> **Experimental - in progress** · Release candidate 4.3-RC12.1

# 🦝 Rakuna · Frontend Code Review

Review a React, TypeScript or Next.js change in GitHub Copilot. Rakuna follows the change into the code that uses it. For example, replacing a link with a button can break an unchanged Cypress selector.

## Install

Copy both folders from [`.github/skills/`](.github/skills/) into your project's `.github/skills/` or your personal `~/.copilot/skills/`. Pick one location. When upgrading, back up and replace the old folders so obsolete files do not remain.

Open a fresh chat in your project. Choose the model in your IDE. For a lower-cost review, select a less expensive model before you start. Rakuna leaves model selection to the host.

## Run your first review

Review uncommitted changes without editing files.

```text
/rakuna-frontend-code-review review
```

To review a branch, add `main...HEAD` after `review`. Replace `main` with your base branch.

| I want to… | Command |
|---|---|
| Review a pull request privately | `/rakuna-frontend-code-review review pr <URL>` |
| Check what could break outside the diff | `/rakuna-change-impact main...HEAD` |
| Focus on accessibility and CSS | `/rakuna-frontend-code-review review only=accessibility,css` |
| Review without a subagent | `/rakuna-frontend-code-review review solo` |
| See available checks | `/rakuna-frontend-code-review configure list` |

A normal review uses one fresh subagent. If your IDE cannot start one, use `review solo`. Linked PRs require read access. Rakuna does not post comments or run PR code.

## Read the result

- **OPEN** — a confirmed issue needs attention.
- **INCOMPLETE** — an important check or piece of evidence is missing.
- **VERIFIED** — the requested checks found no remaining issue within scope.

Check the evidence before merging. To authorize local edits and a follow-up audit, use `/rakuna-frontend-code-review fix`.

[Advanced options](.github/skills/rakuna-frontend-code-review/GUIDE.md) · [MIT license](LICENSE)
