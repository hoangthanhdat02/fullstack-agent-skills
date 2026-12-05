---
name: postgres-and-database
description: Design scalable PostgreSQL schemas, write zero-downtime migrations, optimize slow SQL queries with EXPLAIN ANALYZE and strategic indexing, prevent N+1 queries, and handle concurrency/transactions safely. Use when modeling data, writing Prisma/Drizzle/SQL migrations, tuning queries, or configuring Row-Level Security (RLS).
metadata:
  category: backend
  version: "1.0.0"
---

# PostgreSQL & Database Engineering

Your database schema and query patterns are the hardest things to change later. Design for data integrity first, index deliberately, and migrate without downtime.

## 1. Schema Design & Data Integrity
- **Enforce invariants in the database, not just app code:** Use `NOT NULL`, `UNIQUE`, `FOREIGN KEY`, and `CHECK` constraints so corrupted data cannot slip in through scripts or bugs.
- **Use accurate PostgreSQL data types:**
  - `TIMESTAMPTZ` (never `TIMESTAMP` without time zone).
  - `BIGINT` / `UUID` (UUIDv7 preferred for B-tree locality) for primary keys.
  - `NUMERIC` or integer cents (`BIGINT`) for money—never `FLOAT`/`DOUBLE`.
  - `TEXT` instead of arbitrary `VARCHAR(255)` (use `CHECK (length(col) <= N)` if a limit is needed).
  - `JSONB` for genuinely semi-structured attributes, not as a dumping ground for relational data.
- **Explicit foreign-key indexes:** PostgreSQL does **not** automatically index foreign key columns—add indexes on FK columns used in joins or parent-delete cascades.

## 2. Query Performance & Indexing
- **Eliminate N+1 queries:** Never run a DB query inside a loop. Use `JOIN`, `WHERE id = ANY($1)`, DataLoader batching, or ORM `include`/`with` carefully.
- **Select only needed columns:** Avoid `SELECT *` on wide tables or tables containing large `JSONB`/`TEXT` blobs.
- **Composite index column order (ESR rule):** Put **Equality** columns first, then **Sort** columns, then **Range** columns.
- **Use Partial Indexes** for skewed queries (e.g., `CREATE INDEX idx_jobs_pending ON jobs(created_at) WHERE status = 'pending'`).
- **Verify with `EXPLAIN (ANALYZE, BUFFERS)`:** Never guess why a query is slow—check for unexpected `Seq Scan`, high buffer reads, or row-estimate mismatches.

## 3. Zero-Downtime Migrations (Expand & Contract)
Never lock production tables during deploys:
- **Adding a column:** Nullable or with a constant default (instant in Postgres 11+); avoid volatile defaults that rewrite the table.
- **Creating indexes:** Use `CREATE INDEX CONCURRENTLY` (outside a transaction block) on large live tables to avoid blocking writes.
- **Renaming or dropping columns/tables:** Do it in 2 deploys—(1) stop reading/writing the old column in app code, (2) drop it in a subsequent migration.
- **Adding `NOT NULL` / `CHECK` on large tables:** Add `NOT VALID`, run `VALIDATE CONSTRAINT`, then enforce.

## 4. Concurrency, Transactions & Multi-Tenancy
- **Keep transactions short:** Never hold a DB transaction open while calling external HTTP APIs or sending emails.
- **Prevent race conditions & lost updates:** Use atomic SQL (`UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1`), optimistic locking (`version` column), `SELECT ... FOR UPDATE`, or `FOR UPDATE SKIP LOCKED` for job queues.
- **Connection pooling:** Always use a pooler (PgBouncer / Supabase Supavisor / RDS Proxy) in serverless or high-concurrency deployments.
- **Multi-tenant isolation:** Scope every query by `tenant_id` / `org_id` and consider PostgreSQL Row-Level Security (RLS) for defense-in-depth.

See `references/query-optimization.md` for `EXPLAIN ANALYZE` patterns and concurrency SQL snippets.
