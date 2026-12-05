---
name: security-and-auth
description: Audit and harden full-stack applications against OWASP Top 10 vulnerabilities, BOLA/IDOR, authentication/session flaws, injection attacks, SSRF, and secret leaks. Use when implementing auth/RBAC, handling user input or file uploads, reviewing API endpoints, or preparing for production release.
metadata:
  category: security
  version: "1.0.0"
---

# Full-Stack Security & Authentication

Security is enforced on the server, never trusted from the client. Assume every request, header, cookie, query param, and webhook can be forged or tampered with.

## 1. Authentication & Session Hygiene
- **Passwords:** Hash with `Argon2id` (preferred) or `bcrypt` (cost >= 12). Never use MD5/SHA-256 for passwords.
- **Sessions / Tokens:**
  - Store session tokens or refresh tokens in `HttpOnly`, `Secure`, `SameSite=Lax` (or `Strict`) cookies—avoid storing long-lived JWTs in `localStorage` where XSS can exfiltrate them.
  - Keep access JWTs short-lived (5–15 min), verify `alg` explicitly (reject `none`), validate `iss`, `aud`, and `exp`.
  - Rotate refresh tokens on use and support server-side revocation on logout or password change.
- **Brute-force protection:** Rate-limit login, password reset, OTP verification, and registration endpoints by IP + account identifier. Return generic auth failure messages (`Invalid credentials`) to prevent account enumeration.

## 2. Authorization (Preventing BOLA / IDOR — #1 API Bug)
- **Verify ownership/tenant on EVERY resource access:** Never assume that knowing a resource `id` grants access. Always scope queries by `AND user_id = $currentUserId` or `AND org_id = $currentOrgId`.
- **Deny by default:** Every route and Server Action must require authentication unless explicitly marked public.
- **Prevent Mass Assignment:** Explicitly pick allowed fields via a validation schema before updating DB records—never pass `req.body` directly into `prisma.user.update({ data: req.body })` (prevents `role: "admin"` escalation).

## 3. Injection, XSS, CSRF & SSRF Prevention
- **SQL / NoSQL Injection:** Always use parameterized queries / ORM query builders. Never interpolate user input into raw SQL or regexes.
- **XSS:** Rely on framework auto-escaping; forbid `dangerouslySetInnerHTML` / `v-html` / `innerHTML` unless sanitized through a strict allowlist sanitizer (e.g., DOMPurify) and backed by a Content-Security-Policy (CSP).
- **SSRF:** When fetching user-supplied URLs (webhooks, link previews, avatars), parse the URL, allow only `https:`, block private/loopback/link-local IP ranges (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.169.254`, `::1`), and re-validate after DNS resolution/redirects.
- **File Uploads:** Validate MIME type by magic bytes (not just filename), enforce strict size limits, generate random storage keys (prevent path traversal), and serve uploads from a separate domain/bucket with `Content-Disposition: attachment` when appropriate.

## 4. Secrets & Supply Chain Hygiene
- **Zero hardcoded secrets:** Never commit API keys, DB URLs, JWT secrets, or `.env` files. Provide `.env.example` with empty placeholders.
- **Client bundle isolation:** Only expose genuinely public keys via `NEXT_PUBLIC_*` / `VITE_*`. Never leak service-role keys or private webhooks to the browser.
- **Security headers:** Enable `HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` (or CSP `frame-ancestors`), and strict CORS allowlists (never `origin: '*'` with `credentials: true`).

See `references/security-checklist.md` for a pre-release security audit checklist.
