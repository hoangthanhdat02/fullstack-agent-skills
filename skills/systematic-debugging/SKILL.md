---
name: systematic-debugging
description: Diagnose and fix bugs, test failures, build errors, and production regressions using a strict 4-phase root-cause methodology. Use whenever debugging unexpected behavior, failing tests, stack traces, flaky issues, or performance regressions—never guess or apply shotgun edits.
metadata:
  category: workflow
  version: "1.0.0"
---

# Systematic Debugging

Never apply blind "try this and see if it works" edits. Every fix must follow a verified root cause and end with a regression test.

## The 4-Phase Debugging Protocol

### Phase 1: Reproduce & Isolate
1. **Read the full error carefully:** Exact stack trace, error code, line number, environment, and inputs. Do not skim.
2. **Establish a minimal reliable reproduction:** A failing unit/integration test, a `curl` request, or exact UI steps.
3. **Check recent changes:** Inspect `git status` and `git diff` if the issue is a regression.
4. **Narrow the blast radius:** Determine which layer owns the failure (UI state, network/API payload, auth middleware, business logic, database query, or environment config).

### Phase 2: Form Falsifiable Hypotheses
1. Trace the actual data flow from entry point to failure site—read the real code, do not assume how a helper behaves.
2. List 1–3 concrete hypotheses ranked by likelihood.
3. For the top hypothesis, design the **smallest observation** (targeted log, breakpoint, SQL `EXPLAIN`, or assertion) that proves or disproves it.
4. **Stop if you have tried 2 fixes that didn't work:** Your mental model is wrong. Step back, re-read the data flow, and question your assumptions (caching, stale build output, wrong env file, async race condition, mutation of shared state).

### Phase 3: Fix the Root Cause (Not the Symptom)
- Fix the underlying defect at its source, not by adding defensive band-aids downstream (e.g., don't silence `undefined` with `?.` if the value should never be `undefined`).
- Keep the diff minimal and focused—do not bundle unrelated refactors into a bug fix.
- Check if the same bug pattern exists in sibling code paths.

### Phase 4: Verify & Lock In Prevention
1. **Write a regression test** that fails before your fix and passes after it.
2. Run the targeted test, then run the broader affected test suite + typecheck/lint.
3. Verify the original reproduction scenario end-to-end.
4. Remove any temporary debug logs before finishing.

## Common Full-Stack Root-Cause Traps
- **Async / Race conditions:** Missing `await`, stale React closures, out-of-order network responses, concurrent DB updates without locks.
- **Boundary mismatches:** Timezone/UTC vs local dates, `null` vs `undefined`, string vs number IDs, JSON serialization stripping `Date`/`BigInt`.
- **Caching & Stale State:** Next.js route/data cache, React Query stale keys, Redis cache invalidation missed, stale build artifacts.
- **Environment & Config:** Missing env vars, CORS/cookie `SameSite`/`Secure` flags differing between `localhost` and HTTPS production.

## Completion Gate
Before claiming a bug is fixed, state clearly:
1. **Root cause** (exact file and mechanism).
2. **Fix applied** (why it addresses the root cause).
3. **Verification evidence** (exact command and output proving the fix and no regressions).
