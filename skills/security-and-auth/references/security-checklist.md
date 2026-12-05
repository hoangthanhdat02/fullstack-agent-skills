# Pre-Release Full-Stack Security Audit Checklist

## Authentication & Sessions
- [ ] Passwords hashed with Argon2id or bcrypt (never plaintext or fast hashes).
- [ ] Auth cookies set `HttpOnly`, `Secure`, `SameSite=Lax|Strict`.
- [ ] Auth endpoints (login, signup, reset, OTP) have rate limiting.
- [ ] Password reset tokens are cryptographically random, single-use, hashed in DB, and expire quickly (<= 1 hour).

## Authorization & Multi-Tenancy
- [ ] Every protected route, Server Action, and GraphQL resolver checks both AuthN and AuthZ.
- [ ] Direct object references (`GET/PATCH/DELETE /items/:id`) verify resource ownership / tenant membership server-side.
- [ ] Admin routes verify role/permissions server-side (not just hiding UI buttons).
- [ ] Request bodies are strictly schema-validated; mass assignment of sensitive fields (`role`, `plan`, `orgId`, `isVerified`) is impossible.

## Input, Data & External Integrations
- [ ] Zero string-interpolated SQL queries.
- [ ] Webhooks verify cryptographic HMAC signatures using constant-time comparison (`crypto.timingSafeEqual`) and check timestamps against replay attacks.
- [ ] Outbound URL fetches protect against SSRF (private IP / metadata endpoint blocklist).
- [ ] Logs and error responses strip passwords, tokens, API keys, and sensitive PII.

## Infrastructure & Headers
- [ ] `.env` files are in `.gitignore`; no secrets exist in git history or client bundles.
- [ ] CORS restricts origins to trusted domains when `credentials: true`.
- [ ] Dependency audit (`npm audit` / `pnpm audit`) checked for critical/high exploitable CVEs.
