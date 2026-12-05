---
name: spec-and-plan
description: Turn vague feature ideas into crisp specifications, resolve design ambiguities through Socratic questioning, and break work into verifiable implementation plans before writing code. Use when starting a new feature, architectural change, or multi-file task where requirements or edge cases are not yet locked down.
metadata:
  category: workflow
  version: "1.0.0"
---

# Spec-Driven Development & Planning

Never jump straight into coding on a non-trivial feature. Clarify the contract first, surface hidden assumptions, and produce a step-by-step plan with concrete verification criteria.

## Core Workflow

### Phase 1: Explore Existing Context First
Before asking the user questions, inspect the codebase to answer what you can yourself:
- Identify existing patterns, conventions, domain models, and libraries already in use.
- Check where similar features live so new code reuses established abstractions (YAGNI).
- Note hard constraints (runtime, database schema, auth model, API style).

### Phase 2: Socratic Design Interrogation
Ask **only** high-leverage questions that change architecture, data models, or user-facing behavior. Group related questions concisely and provide a recommended default for each.

Cover these branches when unclear:
1. **Goal & Non-Goals:** What is explicitly out of scope for this iteration?
2. **Data & State:** What entities change? What invariants must hold?
3. **Edge Cases & Failure Modes:** Empty states, concurrent writes, partial failures, permissions, and retries.
4. **Backward Compatibility:** Will existing API clients, migrations, or stored data be affected?

### Phase 3: Write the Specification
For any multi-file or cross-layer feature (DB + API + UI), write a concise spec using `references/spec-template.md` covering:
- Problem statement & acceptance criteria (observable, testable outcomes)
- Data model / schema changes
- API contract (endpoints, payloads, error codes)
- UI states (loading, empty, error, success)
- Explicit out-of-scope items

### Phase 4: Bite-Sized Implementation Plan
Break the spec into small, sequential tasks (each completable and verifiable independently):
1. **Exact file paths** to create or modify.
2. **Order of operations** (typically: schema/types -> backend logic & tests -> API/UI wiring -> E2E verification).
3. **Verification command** for each step (unit test, typecheck, build, or curl/browser check).

## Anti-Patterns
- Asking 15 trivial questions that could have been answered by reading the repo.
- Writing speculative abstractions for hypothetical future requirements.
- Starting to edit files while core requirements or data contracts are still ambiguous.
- Creating vague plan steps like "implement backend" without file targets or acceptance tests.

## Completion Gate
Do not begin implementation until:
- Every critical ambiguity is resolved or explicitly documented as an assumption.
- Every task in the plan has a concrete verification check.
