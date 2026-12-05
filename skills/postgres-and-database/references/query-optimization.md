# PostgreSQL Query Optimization & Concurrency Reference

## 1. Diagnosing Slow Queries
Run:
```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, status, created_at
FROM orders
WHERE org_id = 'org_123' AND status = 'pending'
ORDER BY created_at DESC
LIMIT 20;
```
Look for:
- **`Seq Scan`** on large tables -> add targeted composite or partial index.
- **`Sort` with `external merge Disk`** -> align index order with `ORDER BY` or avoid sorting huge unfiltered sets.
- **Large gap between `rows=...` (estimated) and `actual rows=...`** -> run `ANALYZE table_name;` to refresh planner statistics.
- **High `Buffers: shared read=...`** -> query is reading too many pages from disk (missing index or overly wide `SELECT *`).

## 2. Atomic Balance / Inventory Update (No Lost Updates)
```sql
UPDATE wallets
SET balance_cents = balance_cents - $1,
    updated_at = NOW()
WHERE id = $2
  AND balance_cents >= $1
RETURNING id, balance_cents;
```
If zero rows are returned, reject with `409 Conflict` (insufficient funds)—no separate read-then-write race window.

## 3. Safe Concurrent Job Queue Claiming (`SKIP LOCKED`)
```sql
WITH next_job AS (
  SELECT id
  FROM background_jobs
  WHERE status = 'pending'
    AND run_at <= NOW()
  ORDER BY run_at ASC
  LIMIT 1
  FOR UPDATE SKIP LOCKED
)
UPDATE background_jobs
SET status = 'processing',
    started_at = NOW(),
    attempts = attempts + 1
FROM next_job
WHERE background_jobs.id = next_job.id
RETURNING background_jobs.*;
```

## 4. Row-Level Security (RLS) Pattern
```sql
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY projects_tenant_isolation ON projects
  USING (org_id = current_setting('app.current_org_id', true)::uuid);
```
Always ensure `org_id` is indexed so RLS predicates do not degrade into sequential scans.
