---
name: git-workflow-and-release
description: Maintain clean Git history, atomic Conventional Commits, high-signal Pull Requests, safe branching/rebasing, and zero-drama releases. Use when committing changes, preparing PR descriptions, resolving merge conflicts, or cutting a release.
metadata:
  category: devops
  version: "1.0.0"
---

# Git Workflow & Release Hygiene

Treat Git history as long-term documentation for your future self and teammates. Every commit should be atomic, verifiable, and explain *why*.

## 1. Atomic Commits & Conventional Commits
- **One logical change per commit:** Keep refactors, formatting changes, and feature/bug fixes in separate commits so `git bisect` and `git revert` work cleanly.
- **Never commit broken code** to shared branches—run lint/typecheck/tests before committing.
- **Use Conventional Commits format:**
  `<type>(<optional-scope>): <imperative lowercase summary>`
  - `feat(auth): add refresh token rotation`
  - `fix(orders): prevent duplicate charge on webhook retry`
  - `refactor(db): extract pagination helper`
  - `test(billing): add BOLA integration tests for invoices`
  - `chore(ci): cache pnpm store in PR workflow`
  - `docs(readme): document local docker setup`
- Explain **why** (context, trade-offs, linked issue) in the commit body when the diff alone isn't self-explanatory.

## 2. Safe Branching & Git Hygiene
- Create short-lived feature/fix branches (`feat/<slug>`, `fix/<slug>`) from an up-to-date `main`.
- Inspect `git status` and `git diff --staged` before every commit to ensure no accidental `.env` files, debug logs, or unrelated edits sneak in.
- **Never force-push (`git push --force`) to `main` or shared branches.** On personal feature branches, use `--force-with-lease` only when intentionally rebasing.
- Never run destructive commands (`git reset --hard`, `git clean -fd`) without confirming no uncommitted work will be lost.

## 3. High-Signal Pull Requests
Keep PRs small and reviewable (ideally < 400 lines of meaningful diff). Structure every PR description clearly:
1. **What & Why:** Concise problem statement and approach.
2. **Key Changes:** Bullet list of the main architectural/file changes.
3. **Verification:** Exact commands run + screenshots/recordings for UI changes.
4. **Risks & Rollback:** Migrations, feature flags, or rollback steps if applicable.

## 4. Release Discipline
- Follow Semantic Versioning (`MAJOR.MINOR.PATCH`).
- Verify CI is green on `main`, review commits since the last tag (`git log <last-tag>..HEAD --oneline`), update `CHANGELOG.md` if maintained, and create an annotated tag (`git tag -a v1.2.0 -m "Release v1.2.0"`).
