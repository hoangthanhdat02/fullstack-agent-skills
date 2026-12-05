---
name: react-nextjs-architecture
description: Build high-performance, maintainable React 19 and Next.js App Router applications using Server Components, parallel data fetching, clean component composition, and Core Web Vitals optimization. Use when architecting pages, components, data fetching, Server Actions, or diagnosing React/Next.js performance issues.
metadata:
  category: frontend
  version: "1.0.0"
---

# React & Next.js Architecture

Design React and Next.js apps around **minimal client JavaScript**, **zero async waterfalls**, **clean component composition**, and **strict Server/Client boundaries**.

## 1. Server & Client Component Boundaries (App Router)
- **Server Components by default:** Fetch data, read secrets, and render static/heavy markup on the server.
- **Push `'use client'` to the leaves:** Only mark interactive islands (forms, modals, stateful widgets) as client components. Pass server-fetched data down as serializable props, or pass Server Components as `children` into Client wrappers.
- **Never import server-only secrets/DB clients into client modules:** Guard sensitive modules with `import 'server-only'`.

## 2. Eliminating Data Waterfalls (Highest Performance Impact)
- **Parallelize independent fetches:** Use `Promise.all([getUser(), getStats()])` instead of sequential `await` chains.
- **Stream slow sections with `<Suspense>`:** Do not block the entire page on one slow widget; wrap slow async Server Components in `<Suspense fallback={<Skeleton />}>`.
- **Preload & deduplicate:** Use React `cache()` to deduplicate identical per-request DB/API reads across nested Server Components.
- **Keep Server Actions lean & secure:** Treat every Server Action as a public HTTP endpoint—authenticate, authorize, validate input with Zod, mutate, and call `revalidatePath` / `revalidateTag`.

## 3. Scalable Component Composition
- **Avoid boolean prop explosion:** Do not add `isCompact`, `hasFooter`, `showAvatar`, `isEditing` to one monolithic component. Use **Compound Components** (`<Card><Card.Header /><Card.Body /></Card>`) or composition via `children` / slots.
- **Derive state instead of syncing with `useEffect`:** If a value can be computed from props or existing state, compute it during render. Never use `useEffect` to copy props into state or transform data for rendering.
- **Colocate state:** Keep state as close as possible to where it is used. Lift state only when siblings truly need to share it; use URL search params (`nuqs` / `useSearchParams`) for shareable filter/sort/pagination state.
- **Keep `useEffect` for external synchronization only** (subscriptions, DOM APIs, timers)—always return a cleanup function.

## 4. Bundle Size & Core Web Vitals (LCP, INP, CLS)
- Avoid barrel-file imports (`import { Icon } from '@/components'`) that pull entire libraries into client bundles.
- Lazy-load heavy client-only widgets (charts, rich text editors, maps) with `next/dynamic` (`{ ssr: false }` when browser-only).
- Always specify image dimensions (`next/image` with `priority` on the above-the-fold LCP hero image) and use `next/font` to eliminate CLS.

See `references/performance-checklist.md` when auditing a slow route or optimizing Core Web Vitals.

## Anti-Patterns
- Fetching data inside `useEffect` in a Next.js App Router page when a Server Component or React Query/SWR should own it.
- Putting `'use client'` at the root layout or top-level page unnecessarily.
- Creating inline object/function props blindly without profiling, or conversely wrapping everything in `useMemo`/`useCallback` prematurely.
