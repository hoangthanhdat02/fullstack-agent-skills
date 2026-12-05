---
name: session-handoff
description: Create a crisp, lossless handoff summary of current progress, decisions, modified files, open blockers, and exact next steps so a new agent session or teammate can resume work immediately without re-discovering context. Use when wrapping up a long coding session, hitting context limits, or pausing mid-feature.
metadata:
  category: workflow
  version: "1.0.0"
---

# Session Handoff

When context grows large or work pauses mid-task, distill the working state into a structured, self-contained handoff document so the next session starts at full speed.

## What to Gather Before Writing
1. Run `git status` and `git diff --stat` to capture exact modified/untracked files.
2. Note the current git branch and latest commit hash.
3. Record the exact verification status (which tests/builds pass, which fail, and exact error snippets).
4. List any running background processes, env vars, or local migrations needed.

## Handoff Template

```markdown
# Handoff: <Task / Feature Title>
- **Branch:** `<branch-name>` (HEAD: `<short-sha>`)
- **Status:** In Progress | Blocked | Ready for Review

## 1. Objective
<1-2 sentences stating the goal and acceptance criteria.>

## 2. Completed Work
- `path/to/file.ts` — <what changed and why>
- `path/to/test.ts` — <what is now verified>

## 3. Key Decisions & Constraints
- <Decision made + rationale, so the next session does not undo or re-debate it>
- <Discovered gotcha or codebase constraint>

## 4. Current Verification State
- Passing: `<exact command>`
- Failing / Pending: `<exact command + concise failure reason>`

## 5. Exact Next Steps (In Order)
1. <Concrete next action with file path>
2. <Following action>
3. <Final verification command>

## 6. Open Questions / Blockers
- <Only unresolved items requiring user input or external info; otherwise "None">
```

## Rules
- **Be concrete:** Always include real file paths, symbol names, and runnable commands—never vague summaries like "worked on auth".
- **Do not dump raw logs:** Summarize errors to the 3–5 lines that matter.
- **Save when requested:** If working in a long-running repo, write to `docs/handoff.md` (or a scratch/artifact path) so the next session can read it in one step.
