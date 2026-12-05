---
name: backend-api-design
description: Design and implement clean, resilient, scalable backend services and APIs (REST, tRPC, GraphQL) with modular architecture, strict input validation, consistent error contracts, idempotency, and observability. Use when building NestJS, Node/Express/Fastify, Next.js Route Handlers, or FastAPI backend endpoints and services.
metadata:
  category: backend
  version: "1.0.0"
---

# Backend Architecture & API Design

Build backend services that are predictable for clients, easy to test in isolation, and resilient under real production traffic.

## 1. Clean Modular Architecture
Separate concerns into clear, testable layers—never put SQL queries, business rules, and HTTP status handling in the same controller function:
- **Transport / Controller layer:** Parse & validate HTTP/RPC inputs, check auth, delegate to service, map domain results/errors to HTTP responses.
- **Service / Domain layer:** Pure business rules, invariants, orchestration, transaction boundaries. Zero dependency on `req`/`res` objects.
- **Repository / Data Access layer:** Queries, ORM/SQL calls, external API clients.

Organize by **feature/domain module** (`modules/orders/`, `modules/billing/`) rather than giant global `controllers/` and `services/` folders.

## 2. API Contract Standards
- **Predictable REST semantics:** Plural nouns (`/v1/orders`, `/v1/orders/:id`), proper HTTP verbs (`GET`, `POST`, `PATCH`, `DELETE`), and accurate status codes (`200`, `201`, `204`, `400`, `401`, `403`, `404`, `409`, `422`, `429`, `500`).
- **Explicit DTOs & Boundary Validation:** Validate all params, query strings, and bodies with a schema validator (Zod, class-validator, Pydantic). Reject unknown fields or strip them explicitly to prevent mass assignment.
- **Never return raw ORM entities directly:** Map to explicit response DTOs so internal fields (`passwordHash`, `deletedAt`, internal flags) can never leak.
- **Consistent Error Format:** Use a uniform structure (e.g., RFC 9457 Problem Details or `{ error: { code, message, details?, requestId } }`). Never expose stack traces or raw SQL errors in production responses.

## 3. Pagination, Filtering & Idempotency
- **Always paginate list endpoints:** Enforce a hard `maxLimit` (e.g., `<= 100`). Prefer **cursor-based pagination** for large/real-time feeds; offset pagination is acceptable only for small bounded admin tables.
- **Idempotency for critical mutations:** Support `Idempotency-Key` headers (or unique constraint upserts) for payments, order creation, and webhook handlers so network retries never duplicate side effects.
- **Explicit timeouts & retries:** Every outbound HTTP call must have a strict timeout, bounded retries with exponential backoff + jitter (only on retryable errors like `429`/`5xx`/network timeouts), and never retry non-idempotent writes blindly.

## 4. Structured Logging & Observability
- Emit structured JSON logs with `requestId` / `traceId`, `userId`, latency, and status code.
- Never log secrets, bearer tokens, passwords, or raw PII.
- Expose lightweight `/health` (liveness) and `/ready` (DB/cache connectivity) endpoints.

See `references/api-standards.md` for error payload templates, status code mapping, and NestJS/Node layering conventions.
