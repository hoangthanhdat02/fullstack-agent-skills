---
name: post-task-verification
description: Enforce a mandatory end-to-end verification gate (static checks, backend API/DB checks, and real browser frontend checks) immediately after AI finishes coding a task. Use before claiming any feature, bugfix, or refactor is done—evidence before claims, always.
metadata:
  category: workflow
  version: "1.0.0"
---

# Post-Task Verification Gate

**Iron Law:** *No completion claims without fresh verification evidence executed after the final edit.*

Never rely on memory, stale test runs, linter-only checks, or "it should work" assumptions. Before saying a task is done, prove both Backend and Frontend actually work end-to-end.

## The 4-Step Verification Protocol

### 1. Static & Build Gate (Mandatory for Every Task)
Run the project's real checks after your **last** file edit:
- Typecheck (`tsc --noEmit` / `pnpm typecheck`)
- Linter (`pnpm lint`)
- Production build if routing, imports, env, or bundling changed (`pnpm build`)
- Confirm zero errors and zero newly introduced `@ts-ignore` or skipped tests (`.only` / `.skip`).

### 2. Backend & API Verification Gate (When Backend/DB/Server Actions Changed)
1. **Run targeted + affected test suite** (unit + integration against test DB).
2. **Smoke-test the live endpoint / Server Action** (via `curl`, Supertest, or test script):
   - Happy path returns expected `2xx` status and exact response DTO shape (no leaked internal fields).
   - Invalid payload returns `400`/`422` with structured validation error.
   - AuthZ check: unauthenticated returns `401`; wrong user/tenant returns `403`/`404` (BOLA check).
3. **Verify persistence & side effects:** Confirm DB rows/migrations/cache invalidation updated as expected and server logs show zero unhandled exceptions.

### 3. Frontend & Browser Verification Gate (When UI/Client/Routes Changed)
Verify in a **real headless/live browser** (Playwright, browser tool, or E2E suite)—never judge UI correctness from JSX code alone:
1. **Runtime health:** Page renders with zero `console.error`, zero uncaught `pageerror`, and zero unexpected `4xx`/`5xx` network responses.
2. **Interactive flow:** Walk through the exact user journey (fill form -> submit -> verify updated UI & persistence after reload).
3. **UI states & layout:** Verify Loading, Empty, and Error states, plus responsive layout at mobile (`375px`) and desktop (`1280px`) with no horizontal overflow.
4. **Clean up:** Remove any temporary Playwright/curl verification scripts before finishing.

### 4. Evidence-Backed Completion Report
Only after Steps 1–3 pass, report completion with:
- **Exact commands run** and **observed results** (pass/fail counts, exit code `0`, HTTP status, browser check outcome).
- **Explicit scope:** State clearly if any layer was skipped (e.g., "Backend-only task; no UI changes") or blocked (e.g., missing external API key).

See `references/verification-checklist.md` for copy-ready Backend smoke-test and Playwright verification patterns.

## Anti-Patterns
- Saying "All tests pass" after only running `tsc` or `eslint`.
- Editing a file *after* running tests and not re-running the verification suite.
- Reporting mocked unit tests as proof that the real API + database + UI integration works.
