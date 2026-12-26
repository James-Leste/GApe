# 64 – Full-height sections overflow under the sticky header

| Field | Value |
| --- | --- |
| Status | Implemented 3544fb1 |
| Priority | P2 |
| Area | Visual system / Landing page |
| Owner | — |
| Depends on | — |
| Related | [10](10-auth-pages-not-responsive.md), [57](57-landing-empty-about-section.md), [70](70-editor-page-scrolls-as-a-whole.md), [71](71-auth-pages-scroll-outside-header.md) |
| Files | `app/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The landing page's sections use `h-screen` (100% of the window height) inside the content area that sits under the 56px sticky header. Each section is 56px taller than the visible space.

### Impact

The page always scrolls a little, and content meant to be centered sits low on the screen.

## Solution

### Approach

Size sections to the space under the header (`min-h-full`, or `min-h-[calc(100dvh-3.5rem)]`), following the authentication layout's approach. Use `dvh` units so mobile browsers' address bars don't cause jumps.

### Acceptance criteria

- [x] No page scrolls when its content fits in the window.
- [x] Centered content looks centered in the visible area.

### Implementation notes

- Fixed for the authentication pages in [10](10-auth-pages-not-responsive.md).
- The landing page no longer uses `h-screen`. Its sections take their content height with padding, and the page wrapper is `flex min-h-full flex-col` with a `mt-auto` footer. So the page fills the space under the header when content is short, and grows normally when it is long.
- No fixed-height hero, so there is nothing to vertically center against a miscalculated height. `app/layout.tsx` needed no change, and no other page uses `h-screen`.

### Verification

- Dev server at 1280×1400: the scroll height equals the window height (no scrollbar) and the footer's bottom edge is on the window's bottom edge.
- At 1280×800 the page scrolls only because its content (1057px) is taller than the window.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Removed the `h-screen` sections from the landing page.
