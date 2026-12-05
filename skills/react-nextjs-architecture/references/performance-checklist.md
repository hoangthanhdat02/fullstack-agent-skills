# React & Next.js Performance Audit Checklist

Use this checklist when profiling slow pages, high bundle sizes, or failing Core Web Vitals.

## 1. LCP (Largest Contentful Paint — Target: <= 2.5s)
- [ ] Above-the-fold hero image uses `next/image` with `priority` (or `fetchPriority="high"`) and explicit `width`/`height` or `fill` + `sizes`.
- [ ] Hero image is NOT lazy-loaded and NOT hidden behind client-side data fetching.
- [ ] Independent server data fetches run concurrently via `Promise.all`, and non-critical sections stream via `<Suspense>`.
- [ ] Fonts use `next/font` with `display: 'swap'` and preloaded subsets.

## 2. INP (Interaction to Next Paint — Target: <= 200ms)
- [ ] Expensive state updates (filtering large lists, tab switches) are wrapped in `useTransition` or `useDeferredValue`.
- [ ] Long lists (>100 rows) are virtualized (e.g., `@tanstack/react-virtual`).
- [ ] Heavy third-party scripts load with `next/script` (`strategy="afterInteractive"` or `lazyOnload`).
- [ ] Event handlers do not synchronously block the main thread with heavy JSON/regex/sorting work.

## 3. CLS (Cumulative Layout Shift — Target: <= 0.1)
- [ ] Every image, video, ad slot, and skeleton reserves exact aspect ratio or height before load.
- [ ] Dynamic banners/toasts overlay or animate cleanly without pushing page content down.
- [ ] Skeleton placeholders match the final rendered component height closely.

## 4. Client Bundle Hygiene
- [ ] Run bundle analyzer (`ANALYZE=true next build`) to spot oversized client chunks (>100KB gzipped).
- [ ] Heavy libraries (date formatting, charts, markdown parsers, syntax highlighters) run in Server Components or are dynamically imported.
- [ ] No accidental server SDKs, lodash full imports, or moment.js in the client bundle.
