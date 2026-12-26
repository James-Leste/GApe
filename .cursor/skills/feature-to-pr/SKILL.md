---
name: feature-to-pr
description: Take a described bug or feature from a doc on main to an open pull request.
disable-model-invocation: true
---

# Feature to pull request

The user describes a bug or feature and calls this skill. Calling it approves the pushes in steps 2 and 5, and using the token in the `origin` URL with `api.github.com`. If a command is still blocked, use the approval prompt.

`scripts/ship.py` does the commits, pushes and GitHub calls. It makes one commit per branch, with no agent credit line, and keeps the token out of the output. Run it by its path in the main checkout, from the checkout or worktree it should act on.

## Doc rules

Each doc in `docs/` tracks one feature, bug or problem.

- **Template:** copy `.cursor/rules/feature-template.md` and keep every heading.
- **Path:** `docs/<topic>/<N>-<short-kebab-description>.md`, one level deep. `N` is the next free number in that topic, starting at 0 with no gaps. Add a topic only when no existing one fits.
- **Links:** link related docs both ways in the `Related` row, with relative paths such as `[ui/11](../ui/11-login-loses-requested-page.md)` across topics.
- **Scope:** a new problem found along the way gets its own doc.
- **Log:** add a dated line for each meaningful step.

| Status | Meaning |
| --- | --- |
| `Open` | New, not decided yet. |
| `Approved` | The user approved it. Only the user decides this. |
| `Rejected` | The user decided against it. Never implement it, even if it looks easy. |
| `In progress` | The agent or branch in `Owner` is working on it. Ask before touching its `Files`. |
| `Implemented #<PR number>` | Done. Older docs have a commit SHA instead. Read only the header table, unless you need more. |

The final status uses the pull request number because a squash merge creates its SHA only after the merge, too late for the pull request to carry it.

## 1. Understand the request

Check existing docs for the same problem: `rg -n '^# |^\| Status' docs`. Reuse an `Open` or `Approved` doc and skip to step 3. If the match is `Rejected`, `In progress` or `Implemented`, tell the user and wait.

Split unrelated problems into separate docs, each with its own pull request.

**Done when** each problem has one new or existing doc to track it.

## 2. Record it on main

1. In the main checkout, confirm the branch is `main` with nothing staged, then `git pull --ff-only`. Otherwise tell the user and wait; their work stays as it is.
2. Write the doc as `Open`, following the doc rules. Look at the code enough to name real files and to draft an approach and testable acceptance criteria. Mark guesses about the cause as guesses.
3. Stage only the new doc and the docs linked to it, then:

```bash
python3 .cursor/skills/feature-to-pr/scripts/ship.py commit -m "docs(<topic>): add doc <N> for <problem>"
python3 .cursor/skills/feature-to-pr/scripts/ship.py push
```

**Done when** the doc is on `origin/main` with status `Open`.

## 3. Review, if the user wants one

- **The user asked to review the doc:** show its path, the approach and the acceptance criteria, then end the turn. Once they approve, continue; if they reject it, set `Rejected` on `main` and stop. Put requested changes on `main` as in step 2.
- **Otherwise:** continue straight away.

## 4. Fix it in a worktree, with a subagent

Start one `generalPurpose` subagent per doc. It sees none of this conversation, so its prompt needs:

- the user's own words, the doc path, and any images as attachments
- the worktree command: `git worktree add -b <fix|feat>/<topic>-<N>-<slug> .worktrees/<topic>-<N>-<slug> origin/main`
- "From the main checkout, read `.cursor/skills/feature-to-pr/TESTING.md`, `.cursor/rules/test-account.mdc`, and the doc rules in `.cursor/skills/feature-to-pr/SKILL.md` before you start."
- "Find the cause before changing code. Set the doc to `In progress`, with the branch as `Owner` and today as `Updated`. Stay inside the doc's scope and report other problems instead of fixing them."
- "Fill in `Implementation notes`, `Verification` and `Log`. Tick only the acceptance criteria you tested."
- "Leave the changes uncommitted. Report the cause, the changes, the test results, what you could not test, and the screenshot paths."

Then check its work yourself: read the full diff, look at the screenshots, and rerun the build. Send problems back to the same subagent.

**Done when** every acceptance criterion is ticked or listed as untested with a reason, and the build passes.

## 5. Open the pull request

From the worktree:

1. `ship.py next` prints the next pull request number.
2. In the doc, set `Status` to `Implemented #<number>`, `Owner` to `—`, and `Updated` to today. Add a `Log` line.
3. Stage the fix and the doc, then run `ship.py commit -F <message file>`. Use a Conventional Commits message.
4. Write the body to a file outside the repo, with these sections:
   - `## Summary`: the smallest diff sketch or outline that shows the change, and the doc path
   - `## Evidence`: before, after, and what was not tested
   - `## Merge Danger`: `**Door:**` one-way or two-way, and `**Blast Radius:**`
5. `ship.py publish --title "<commit subject>" --body <file> --expect <number>`
6. If it reports a different number, correct the doc and repeat 3 and 5. The same pull request is updated.
7. `ship.py checks` waits for the Vercel build. If it fails, fix it in the worktree and repeat 3, 5 and 7.

**Done when** the pull request has one commit containing the fix and the doc status, and its checks pass.

## 6. Clean up the worktree

Stop any dev server started from the worktree. Then, from the main checkout, run `git worktree remove .worktrees/<name>`.

Remove only this worktree. Keep the local and remote branches, and every other worktree. If git refuses because of leftover files, show them to the user and let them decide.

For later changes to the pull request, recreate it with `git worktree add .worktrees/<name> <branch>` and repeat steps 4 to 6.

## Report

Give the user the pull request link, the cause and the fix in a sentence or two, and what to check on the Vercel preview, including everything untested.
