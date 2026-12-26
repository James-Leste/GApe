# 10 – Authentication pages break on small screens and always scroll

| Field | Value |
| --- | --- |
| Status | Implemented e9956b1 |
| Priority | P1 |
| Area | Authentication |
| Owner | — |
| Depends on | — |
| Related | [63](63-editor-and-blocks-not-responsive.md), [64](64-full-height-sections-overflow-header.md), [71](71-auth-pages-scroll-outside-header.md) |
| Files | `app/authentication/layout.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Login and register always use a two-column grid (`grid-cols-2`), even on phones, and the form wrapper is fixed at `w-96`. The page container is `h-screen` and sits under the 56px sticky header, so the page is always slightly taller than the window.

### Impact

On a phone the form is squeezed into half the screen. On every screen the page scrolls a little for no reason.

## Solution

### Approach

Use one column by default and switch to two columns from the `lg` breakpoint, hiding the brand panel on smaller screens. Size the page to the space left under the header (`min-h-full`) instead of the full window.

### Acceptance criteria

- [x] Below 1024px only the form shows, centered with side padding.
- [x] From 1024px up, the brand panel and the form sit side by side.
- [x] The form column is at most `max-w-sm` wide and fills the width on small screens.
- [x] No extra scroll when the content fits.

### Implementation notes

- All handled in `app/authentication/layout.tsx`. Individual pages no longer set their own height or grid.

### Verification

- Browser screenshots at about 755px wide (single column) and 1300px wide (two columns).

## Log

- 2026-12-15 — Opened from UI review (split out of the global responsive issue).
- 2026-12-15 — Implemented responsive auth layout.
- 2026-12-15 — Committed in `e9956b1`.
