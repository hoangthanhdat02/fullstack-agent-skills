# Post-Task Verification Reference

## 1. Backend API Smoke-Test Checklist (`curl` / Supertest)
For every newly added or modified endpoint (`METHOD /v1/resource`):
1. **Happy Path (`2xx`):** Valid auth + valid body -> verify status code, JSON keys, and DB persistence.
2. **Validation (`400` / `422`):** Missing required field or wrong type -> verify structured error response (not `500`).
3. **Authentication (`401`):** Omit `Authorization` header / cookie -> verify rejection.
4. **Authorization / BOLA (`403` / `404`):** Use User B's token to read/update/delete User A's resource ID -> verify access denied.
5. **Idempotency / Conflict (`409`):** Repeat creation/payment with same key or invalid state transition -> verify no duplicate side effects.

## 2. Frontend Browser Verification Checklist (Playwright / Browser Tool)
When verifying a UI feature on `http://localhost:<port>`:
- [ ] Attach listeners for `page.on('console', ...)` (fail on `error`) and `page.on('pageerror', ...)`.
- [ ] Attach listener for `page.on('response', ...)` to flag unexpected `5xx` or failed API calls.
- [ ] Exercise the real flow using accessible locators (`getByRole`, `getByLabel`)—never `waitForTimeout(N)`.
- [ ] Reload the page (`page.reload()`) after a mutation to prove state persisted to the backend/DB rather than living only in React state.
- [ ] Check mobile (`375x812`) and desktop (`1280x800`) viewports for horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).

## 3. Pre-Claim Gate Summary
```text
[Last Code Edit] -> [Typecheck + Lint + Build] -> [BE Tests + API Smoke] -> [FE Browser Flow] -> [Report Evidence]
```
If any step fails, fix the root cause and restart verification from Step 1.
