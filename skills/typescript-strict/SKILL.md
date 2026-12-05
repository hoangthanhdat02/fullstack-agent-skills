---
name: typescript-strict
description: Write strict, sound, idiomatic TypeScript with zero unsafe `any`, discriminated unions, runtime boundary validation (Zod/Valibot), and clean type inference. Use when authoring or refactoring TypeScript across frontend, backend, or shared monorepo packages.
metadata:
  category: frontend
  version: "1.0.0"
---

# Strict TypeScript Engineering

Treat the TypeScript compiler as a design partner, not an obstacle to silence with `as any`. Make invalid states unrepresentable at compile time and validate untrusted data at runtime boundaries.

## Core Type Discipline
1. **No `any`:** Use `unknown` for untrusted data, then narrow with type guards or schema parsers (Zod/Valibot).
2. **Avoid unsafe type assertions (`as Foo`):** Prefer type narrowing, `satisfies`, or runtime validation. Reserve `as` only for rare cases where you have proven invariants the compiler cannot see—and leave a brief comment explaining why.
3. **Never use non-null assertions (`!`)** unless immediately guarded or inside test fixtures.
4. **Enable strict compiler options** in `tsconfig.json`: `strict: true`, `noUncheckedIndexedAccess: true`, `exactOptionalPropertyTypes: true` (when compatible), `noImplicitOverride: true`.

## Modeling Domain State Safely
- **Use Discriminated Unions over boolean bags:**
  - Bad: `{ isLoading: boolean; error?: Error; data?: User }` (allows impossible states like loading + error + data).
  - Good:
    ```ts
    type AsyncState<T> =
      | { status: 'idle' }
      | { status: 'loading' }
      | { status: 'error'; error: string }
      | { status: 'success'; data: T };
    ```
- **Enforce exhaustive switches** with `never`:
  ```ts
  function assertNever(x: never): never {
    throw new Error(`Unexpected value: ${JSON.stringify(x)}`);
  }
  ```
- **Prefer `as const` objects + union types over TypeScript `enum`** (better tree-shaking, zero runtime quirks, seamless JSON interop).
- **Use Branded Types for sensitive IDs** when mixing IDs is a bug risk (e.g., `UserId` vs `OrganizationId`).

## Runtime Boundary Validation
TypeScript types vanish at runtime. Validate **every** external boundary:
- HTTP request bodies, query params, path params, headers
- Environment variables (fail fast at startup with a parsed `env` module)
- Third-party API responses, webhook payloads, `JSON.parse`, `localStorage`, and URL search params
- Derive static types directly from schemas (`type CreateUserInput = z.infer<typeof CreateUserSchema>`) so runtime validation and compile-time types never drift.

## Practical Inference & Ergonomics
- Let TypeScript infer local variables and internal return types; **explicitly annotate** exported function signatures, public API boundaries, and React component props.
- Prefer `unknown` in `catch (err)` blocks and write a small `getErrorMessage(err: unknown): string` helper.
- Use `satisfies` to validate an object literal against a type without widening its inferred keys/values.

## Verification Gate
Run `tsc --noEmit` (or project typecheck script) after edits and ensure zero type errors and zero newly introduced `@ts-ignore` / `@ts-expect-error` suppressions without justification.
