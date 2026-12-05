---
name: devops-and-ci-cd
description: Build secure, lean Docker containers, fast deterministic CI/CD pipelines (GitHub Actions), 12-factor environment configuration, and production observability. Use when containerizing services, setting up CI/CD workflows, configuring deployments, or troubleshooting build/runtime infrastructure issues.
metadata:
  category: devops
  version: "1.0.0"
---

# DevOps, Containers & CI/CD

Ship reproducible builds fast, keep containers small and non-root, and make every deployment observable and safely reversible.

## 1. Production Docker Best Practices
- **Multi-stage builds always:** Separate dependency installation/build stages from the minimal runtime image (`node:22-alpine` or distroless). Never ship build tools, devDependencies, or `.git` in production images.
- **Pin base image versions:** Use explicit versions (`node:22.14-alpine`), never floating `:latest`.
- **Run as a non-root user:** Create/use a dedicated low-privilege user (`USER node` or `USER appuser`).
- **Optimize layer caching:** Copy lockfiles and manifests (`package.json`, `pnpm-lock.yaml`) *before* source code so dependency layers stay cached across code edits.
- **Always maintain `.dockerignore`:** Exclude `node_modules`, `.git`, `.env*`, `.next`, `dist`, coverage, and local logs.
- **Add `HEALTHCHECK` & proper signal handling:** Run processes directly (`CMD ["node", "dist/main.js"]` in exec form—not `npm start`) so `SIGTERM` reaches the app cleanly.

## 2. Fast, Trustworthy CI/CD (GitHub Actions)
Every PR pipeline should run fast, parallel quality gates:
1. **Static checks:** Typecheck (`tsc --noEmit`) + Lint + Format check.
2. **Tests:** Unit + Integration tests (with ephemeral Postgres/Redis service containers when needed).
3. **Build verification:** Production build (`next build` / `nest build`) to catch build-time errors before merge.
4. **Security scan:** Dependency audit / secret scanning on PRs.

CI Hygiene:
- Pin third-party Actions to major versions or commit SHAs (`actions/checkout@v4`).
- Use least-privilege `permissions:` (`contents: read` by default).
- Enable concurrency cancellation (`cancel-in-progress: true`) on PR workflows so stale runs don't waste minutes.
- Cache package manager stores (`pnpm`, `npm`, `pip`, Docker Buildx cache).

## 3. 12-Factor Configuration & Safe Deploys
- **Fail fast on startup:** Validate all required environment variables at boot using a typed schema; crash immediately with a clear error if a required secret is missing.
- **Build once, deploy everywhere:** Never bake environment-specific secrets into container images; inject config at runtime.
- **Database migrations in deploy pipelines:** Run backward-compatible migrations *before* rolling out new application replicas, never inside container startup loops across multiple replicas simultaneously.

See `references/dockerfile-patterns.md` for production-ready Node.js/Next.js multi-stage Dockerfile and GitHub Actions templates.
