# Feature Specification Template

Use this template when drafting specs for multi-file or cross-layer full-stack features.

```markdown
# Feature: <Short Name>

## 1. Problem & Goal
- **User problem:** <1-2 sentences>
- **Success metric / outcome:** <Observable result>
- **Explicit non-goals:** <What we will NOT build now>

## 2. Acceptance Criteria
- [ ] Given <precondition>, when <action>, then <observable outcome>.
- [ ] Given <invalid input / unauthorized user>, when <action>, then <exact error behavior>.

## 3. Data & Schema Changes
- Tables / collections affected:
- Migrations required (backward compatible? Y/N):
- Indexes / constraints:

## 4. API / Interface Contract
- Endpoint / RPC / Action: `METHOD /path`
- Auth & Authorization rule:
- Request schema:
- Success response (`2xx`):
- Error responses (`4xx` / `5xx`):

## 5. UI & UX States
- Loading state:
- Empty state:
- Error & retry state:
- Optimistic update or refetch strategy:

## 6. Implementation Plan & Verification
1. **[Step 1 - Schema & Types]** Files: `...` | Verify: `<command>`
2. **[Step 2 - Core Service & Unit Tests]** Files: `...` | Verify: `<command>`
3. **[Step 3 - API / UI Integration]** Files: `...` | Verify: `<command>`
4. **[Step 4 - Full Check]** Verify: typecheck + lint + test suite
```
