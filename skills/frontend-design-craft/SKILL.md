---
name: frontend-design-craft
description: Design and build polished, accessible, responsive web interfaces with intentional typography, coherent design tokens, clear visual hierarchy, and complete UI states—eliminating generic "AI slop" styling. Use when creating landing pages, dashboards, forms, design systems, or auditing/polishing existing UI.
metadata:
  category: frontend
  version: "1.0.0"
---

# Frontend Design Craft (Anti-AI-Slop UI/UX)

Build interfaces that feel deliberately designed by a senior product designer—not generic, purple-gradient, cookie-cutter templates.

## 1. Visual Hierarchy & Design Tokens
- **Start with tokens, not magic numbers:** Use CSS custom properties or Tailwind theme tokens for colors (surface, elevated surface, border, primary text, muted text, accent, semantic status), spacing scale, border radius, and shadows.
- **Restrained color palette:** Pick 1 neutral ramp + 1 intentional primary accent + semantic states (success, warning, destructive). Avoid rainbow badges and gratuitous neon gradients.
- **Typography with clear hierarchy:** Pair a clean sans/display font with a crisp monospace for code/numbers (`tabular-nums` for tables, prices, metrics). Maintain readable line lengths (`max-w-prose` / 60–75ch for body copy) and clear contrast between heading, body, and caption sizes.
- **Consistent spacing rhythm:** Use generous whitespace to separate unrelated groups and tighter spacing inside related groups (Law of Proximity).

## 2. Complete UI States (Never Ship Happy-Path-Only UI)
Every data-driven screen or interactive control **must** explicitly design and implement:
1. **Loading state:** Layout-matched skeletons or subtle inline spinners (no jarring layout jumps).
2. **Empty state:** Helpful message explaining *why* it is empty + a clear primary CTA to create the first item.
3. **Error state:** Human-readable explanation + actionable retry button (never raw stack traces or silent failures).
4. **Overflow & long content:** Graceful truncation (`truncate` / `line-clamp`), responsive wrapping, and tested with long names/emails/numbers.
5. **Interactive states:** Distinct `hover`, `focus-visible`, `active`, and `disabled` styles.

## 3. Accessibility (WCAG 2.1 AA Baseline)
- **Semantic HTML first:** Use `<button>` for actions, `<a href>` for navigation, `<nav>`, `<main>`, `<header>`, `<label htmlFor>`—never clickable `<div>`s.
- **Keyboard navigation:** Every interactive element must be reachable via `Tab`, activatable via `Enter`/`Space`, and show a clear `focus-visible` ring. Modals/drawers must trap focus and close on `Escape`.
- **Contrast:** Text contrast >= 4.5:1 for normal text and >= 3:1 for large text and UI controls. Never rely on color alone to convey status—pair with icons or text labels.
- **Forms:** Associate every input with a visible `<label>`, link validation errors via `aria-describedby`, and preserve user input on submission error.

## 4. Responsive & Micro-Interaction Polish
- Design mobile-first (`375px` -> `768px` -> `1280px+`) without horizontal overflow.
- Keep motion purposeful and fast (`150–250ms`, ease-out) using GPU-composited properties (`transform`, `opacity`), and respect `prefers-reduced-motion`.

See `references/ui-audit-checklist.md` before shipping a major page or reviewing UI quality.

## Anti-Patterns
- Generic dark-purple-glow hero cards with 3 identical icon boxes on every page.
- Low-contrast gray-on-gray text that fails readability.
- Tables that break mobile layouts instead of scrolling horizontally or adapting cleanly.
- Missing confirmation dialogs for destructive actions (delete account, revoke key).
