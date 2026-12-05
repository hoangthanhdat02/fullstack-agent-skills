# Pre-Ship UI & UX Audit Checklist

Run through this checklist before marking any user-facing UI task complete.

## Layout & Responsiveness
- [ ] Tested at mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) with zero horizontal scrollbar.
- [ ] Consistent alignment, padding, and border radius across sibling cards/inputs/buttons.
- [ ] Primary call-to-action (CTA) is visually unmistakable on every screen (max 1 primary button per section).

## Typography & Copy
- [ ] Numeric columns, KPIs, and prices use `font-variant-numeric: tabular-nums`.
- [ ] Button labels use clear action verbs ("Create project", "Save changes") instead of vague "Submit" / "OK".
- [ ] Error messages tell the user *what happened* and *how to fix it*.

## States & Resilience
- [ ] Loading skeleton matches final layout dimensions.
- [ ] Empty state includes clear explanation + next action.
- [ ] Network/server errors show a recoverable state (retry button or dismissible alert).
- [ ] Buttons show loading/disabled state during async submission to prevent double-submit.
- [ ] Long strings (50+ char titles, long emails) truncate or wrap cleanly without breaking flex/grid layouts.

## Accessibility
- [ ] Full keyboard traversal works (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`).
- [ ] `focus-visible` outline is clearly visible on all interactive elements.
- [ ] Icon-only buttons have `aria-label`.
- [ ] Images have meaningful `alt` text (or `alt=""` if purely decorative).
- [ ] Color contrast passes WCAG AA (4.5:1 body, 3:1 UI/large text).
