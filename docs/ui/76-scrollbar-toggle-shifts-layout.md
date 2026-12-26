# 76 – The layout shifts sideways when the scrollbar appears or disappears between pages

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P2 |
| Area | Visual system / All pages |
| Owner | — |
| Depends on | — |
| Related | [68](68-header-menus-hide-scrollbar.md), [70](70-editor-page-scrolls-as-a-whole.md), [73](73-editor-header-overflows-narrow-window.md) |
| Files | `app/globals.css`, `app/layout.tsx` |
| Updated | 2026-12-16 |

## Problem

### Description

Moving between pages makes the whole layout jump sideways by a few pixels. The header's logo and menu, the centered landing hero, the auth card and the dashboard content all move.

The cause is the browser's classic scrollbar (about 15px wide on Windows and on Linux desktops). It only appears when the document is taller than the window, and it takes its width from the page:

- **Pages that scroll the document:** the landing page (`app/page.tsx`, `min-h-full`, taller than most windows), the dashboard (`app/user/[userId]/page.tsx`, `min-h-full`) once there are enough canvases, and the share page (`app/canvas/share/share_list.tsx`, `min-h-full`) with a long CV.
- **Pages that don't:** login and sign-up (`app/authentication/*`), which fit in the window, and the editor (`/canvas/edit/<id>`). Since [70](70-editor-page-scrolls-as-a-whole.md), the editor scrolls inside its own areas (`min-w-0 flex-1 overflow-auto` and the block picker) and the document never scrolls.

When the scrollbar appears, the page gets about 15px narrower. Everything centered moves left by about half of that, and right-aligned items such as the account menu move by the full width. Nothing reserves the scrollbar's space today: `app/globals.css` and `app/layout.tsx` set no `scrollbar-gutter` or `overflow-y` on `html` or `body`.

[68](68-header-menus-hide-scrollbar.md) fixed the same jump when a header menu was open (Radix's scroll lock hid the scrollbar). It did not cover the page-to-page case.

macOS (default settings), iOS and Android use overlay scrollbars that take no space, so users there don't see the shift.

### Impact

The app feels unsteady and less polished: the header and main content wobble on navigation, especially going between the landing page or dashboard and the auth pages or editor. Nothing breaks, but it is the kind of jitter users notice even if they can't name it.

## Solution

### Approach

Options, roughly in order of preference:

1. **Reserve the gutter on the document (recommended).** Add `scrollbar-gutter: stable` to `html` in `app/globals.css`. The browser always keeps the scrollbar's space, whether or not the page scrolls, so the layout width never changes.
   - One line, and no change to how pages scroll.
   - On pages that don't scroll, the reserved strip shows the page background (Base), so it is effectively invisible.
   - The editor also gets an empty strip on the right. That keeps the header in the same place as on other pages, which is the point.
   - Overlay-scrollbar platforms ignore it, so there is no change there.
   - Supported in Chrome and Edge 94+, Firefox 97+ and Safari 18.2+. Older browsers keep today's behaviour.
   - Variant: `scrollbar-gutter: stable both-edges` reserves the same space on the left too, so centered content stays exactly centered. It costs about 15px more width, and the editor is already tight (see [73](73-editor-header-overflows-narrow-window.md)), so the plain `stable` is the better fit.
2. **Always show the scrollbar** with `overflow-y: scroll` on `html`. It works in every browser, but short pages and the editor show an empty, disabled scrollbar track next to the editor's own scrollbars, which looks broken.
3. **Make the area under the header the only scroller on every page.** Make the content area in `app/layout.tsx` an `overflow-y-auto` container with `scrollbar-gutter: stable`, like the editor already does inside itself. The header would never shift and would stay visible on long pages (a leftover noted in 70). But it changes how every page scrolls: back and forward scroll restoration, mobile address-bar collapsing, and `scroll-behavior: smooth` on `html` all depend on document scrolling. That is a much bigger change for the same visible fix.
4. **Compensate with CSS math**, e.g. `padding-left: calc(100vw - 100%)` on a wrapper. It's a known trick, but it's fragile and harder to understand than option 1.

Recommended: option 1 with plain `stable`.

### Acceptance criteria

- [ ] Navigating between landing, login, sign-up, dashboard, editor and share page doesn't move the header logo, header menu or centered content horizontally (measured with classic scrollbars, e.g. Chrome on Windows).
- [ ] Pages that don't scroll show no visible scrollbar track or empty bar.
- [ ] Scrolling, sticky header, header menus (68) and the editor's inner scrolling (70) behave as before.
- [ ] Print output is unchanged.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-16 — Opened at the user's request: the layout shifts slightly when the scrollbar appears or disappears between pages. Traced the cause in code and listed options.
