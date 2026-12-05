---
name: code-review-and-refactor
description: Conduct rigorous staff-engineer code reviews and disciplined, behavior-preserving refactors that eliminate complexity, dead code, and hidden bugs. Use before opening a PR, when auditing a diff, or when simplifying messy modules without breaking existing functionality.
metadata:
  category: workflow
  version: "1.0.0"
---

# Code Review & Disciplined Refactoring

Review code for correctness, security, maintainability, and simplicity—never bikeshed formatting that a linter should own.

## Code Review Checklist (Ordered by Severity)

### 1. Correctness & Edge Cases (`BLOCKER`)
- Does the code actually satisfy the requirements and handle `null`, empty lists, zero, negative numbers, and network/DB failures?
- Are async operations properly awaited, cancelled on unmount, or protected against race conditions?
- Are transactions, retries, and idempotency handled where partial failure could corrupt state?

### 2. Security & Data Integrity (`BLOCKER`)
- Is every external input validated at the boundary?
- Are authorization checks enforced server-side on the target resource (no BOLA/IDOR)?
- Are queries parameterized, secrets kept out of code/logs, and dangerous HTML/eval avoided?

### 3. Architecture & Simplicity (`MAJOR`)
- **YAGNI check:** Are there premature abstractions, unused config flags, or single-use wrappers that add indirection without value?
- **Reuse check:** Does this duplicate logic or UI primitives that already exist in the codebase?
- **Cohesion:** Are functions/components doing too many unrelated things? Can deeply nested `if/else` blocks be flattened with early returns?

### 4. Performance & Scalability (`MAJOR`)
- Are there N+1 database queries, unbounded `SELECT *` without pagination, or missing indexes on hot filters?
- On the frontend: unnecessary re-renders, sequential waterfalls, or heavy client bundles?

### 5. Maintainability & Tests (`MINOR` / `NIT`)
- Do names accurately reflect domain intent?
- Are tests testing observable behavior and covering the new edge cases?

## Refactoring Rules
1. **Never mix refactoring with behavior changes** in the same commit—keep diffs reviewable.
2. **Ensure test coverage first:** If the code you are refactoring has no tests, add characterization tests before touching structure.
3. **Prefer small, reversible steps:** Extract pure functions, flatten conditionals via guard clauses, remove dead code/commented-out blocks, tighten types.
4. **Verify after every step:** Run typecheck + tests to prove behavior is preserved.

## Review Output Format
Group findings clearly by severity:
- **[BLOCKER]** Must fix before merge (bug, security, data loss).
- **[MAJOR]** Strong recommendation (architecture, performance, missing test).
- **[NIT]** Optional polish (naming, readability).
Always cite exact `file:line`, explain *why* it matters, and suggest a concrete fix.
