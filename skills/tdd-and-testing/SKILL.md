---
name: tdd-and-testing
description: Enforce Test-Driven Development (Red-Green-Refactor) and balanced full-stack testing across unit, integration, API, and E2E layers. Use when implementing business logic, fixing bugs, adding API endpoints, or building critical user flows to guarantee verifiable behavior without brittle mocks.
metadata:
  category: workflow
  version: "1.0.0"
---

# TDD & Full-Stack Testing Discipline

Tests exist to give confidence to refactor and ship—not to mirror implementation details. Follow strict Red-Green-Refactor for business logic and bug fixes.

## The Red-Green-Refactor Loop
1. **RED:** Write a failing test that specifies one concrete behavior (input -> observable output or state change). Run it and **confirm it fails for the expected reason**.
2. **GREEN:** Write the minimal production code required to make that test pass. Do not over-engineer yet.
3. **REFACTOR:** Clean up duplication, naming, and structure while keeping all tests green.

## Choosing the Right Test Layer
Follow the **Testing Trophy** for full-stack apps (favoring integration over excessive unit mocking):

| Layer | What to Test | Tools | Speed |
| :--- | :--- | :--- | :--- |
| **Static** | Types, schema contracts, lint rules | TypeScript strict, ESLint, Zod | Instant |
| **Unit** | Pure domain logic, parsers, calculations, state reducers, edge-case validators | Vitest / Jest / Bun test | Milliseconds |
| **Integration** | API routes + service + real test DB (or Testcontainers), React components with user events | Supertest, Testing Library, MSW | Seconds |
| **E2E** | Critical revenue/auth user journeys across real browser + server | Playwright | Tens of seconds |

## High-Signal Testing Rules
- **Test behavior, not implementation:** Assert on rendered UI accessible roles/text, HTTP responses, or persisted DB state—never private methods or internal hook state.
- **Minimize mocks:** Mock only external network boundaries (payment gateways, third-party APIs, clocks, randomness). Never mock the module under test or replace SQL logic with fake repository mocks when a real test DB is available.
- **Isolate test state:** Every test must create its own fixtures and leave no leaked state. Tests must pass in any order and in parallel.
- **Cover the 4 edge categories:** Happy path, invalid input/validation, auth/permission denial, and boundary/empty/concurrency cases.
- **Wait deterministically:** In async/UI tests, use auto-waiting assertions (`findBy*`, Playwright `expect(locator).toBeVisible()`)—never arbitrary `sleep(1000)`.

See `references/testing-patterns.md` for concrete AAA templates, API integration patterns, and Playwright guidelines.

## Verification Gate
Never report tests as passing unless you actually ran the test command after your final edit and inspected the real output (pass count, zero skipped/focused `.only` tests left behind).
