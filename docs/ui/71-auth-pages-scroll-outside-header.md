# 71 – Login and register pages scroll below the header

| Field | Value |
| --- | --- |
| Status | Implemented 9c9df7e |
| Priority | P2 |
| Area | Authentication / Layout |
| Owner | — |
| Depends on | [70](70-editor-page-scrolls-as-a-whole.md) |
| Related | [10](10-auth-pages-not-responsive.md), [64](64-full-height-sections-overflow-header.md), [70](70-editor-page-scrolls-as-a-whole.md), [80](80-preview-illustration-is-static.md) |
| Files | `app/authentication/layout.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The authentication layout (`app/authentication/layout.tsx`, used by login, register and the authentication error page) is `min-h-full`, so it grows with its content and the whole document scrolls. From 1024px wide, the brand panel on the left is 709px tall: heading, the `PagePreview` illustration (330px), the feature list, gaps and `py-10`. On any window shorter than about 766px the page scrolls, even though the login form itself fits (at 1280×600: 766px of content in a 600px window).

### Impact

The login page scrolls for no reason on common laptop screens, and scrolling moves the header and the form.

## Solution

### Approach

Treat the area under the header like the editor in [70](70-editor-page-scrolls-as-a-whole.md): exactly the remaining height, with no document scroll.

- The layout grid is `h-full` with one row that can shrink (`grid-rows-1`).
- The form column scrolls on its own if the window is too short for the form (`overflow-y-auto`). The form is centered with auto margins, so its top can't be cut off when it overflows.
- The brand panel is decorative and doesn't scroll (`overflow-hidden`). The page preview illustration is hidden on windows shorter than 768px, so the heading and feature list still fit.

### Acceptance criteria

- [x] On login, register and the other authentication pages the document never scrolls; the header stays in place.
- [x] The area under the header is exactly the window height minus the header, at any window size.
- [x] If the window is too short for the form, the form column scrolls on its own and every field and button stays reachable.
- [x] On short windows the brand panel shows its heading and feature list without being cut off; the illustration returns on taller windows.

### Implementation notes

- Relies on the shrinkable content area from [70](70-editor-page-scrolls-as-a-whole.md) (`min-h-0` in `app/layout.tsx`).
- `app/authentication/layout.tsx`:
  - The grid is `h-full grid-rows-1` (one row of `minmax(0, 1fr)`), so it can't grow past the window.
  - `<main>` is `flex overflow-y-auto`, and the form wrapper is `m-auto` instead of `items-center justify-center`. Auto margins center the form when it fits and keep its top reachable when it doesn't.
  - The brand panel is `overflow-hidden`. `PagePreview` gets `[@media(max-height:767px)]:hidden`. The panel needs 709px with the illustration, and the space under the 57px header reaches that at a 766px window.
- No page component changed; all three pages pick it up from the layout.

### Verification

- Before, at 1280×600: login was 766px of content in a 600px window.
- After, emulated window sizes on the local dev server:

  | Page and size | Document scrolls | Form column | Brand panel |
  | --- | --- | --- | --- |
  | Login 1280×600 | No | Fits | Fits; illustration hidden |
  | Login 1280×768 | No | Fits | Fits with illustration (712px for 709px) |
  | Login 1280×900 | No | Fits | Fits with illustration |
  | Login 1280×380 | No | Scrolls (512 in 324px); first and last controls reachable | Only padding is clipped; heading and list fully visible |
  | Login 390×700 | No | Fits | Not shown (single column) |
  | Register 1280×600 | No | Scrolls (610 in 543px); wheel scrolling moves only the column | Fits |
  | Register 390×560 | No | Scrolls (594 in 503px); all controls reachable | Not shown |
  | Error 1280×600 | No | Fits | Fits |

- In every case the area under the header runs exactly from 57px to the window's bottom edge.

## Log

- 2026-12-15 — Opened from a user request: the login page should not scroll outside the navigation bar.
- 2026-12-15 — Made the auth layout fixed-height with a scrolling form column and a non-scrolling brand panel. Verified on login, register and error at desktop, short and phone sizes.
- 2026-12-15 — Committed in 9c9df7e.
