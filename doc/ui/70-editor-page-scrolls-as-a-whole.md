# 70 – The editor page scrolls as a whole instead of inside the canvas

| Field | Value |
| --- | --- |
| Status | Implemented 9c9df7e |
| Priority | P1 |
| Area | Canvas editor / Layout |
| Owner | — |
| Depends on | — |
| Related | [13](13-editor-no-page-boundary.md), [63](63-editor-and-blocks-not-responsive.md), [64](64-full-height-sections-overflow-header.md), [69](69-block-picker-scrolls-sideways.md), [71](71-auth-pages-scroll-outside-header.md), [73](73-editor-header-overflows-narrow-window.md), [76](76-scrollbar-toggle-shifts-layout.md) |
| Files | `app/layout.tsx`, `app/canvas/mixed-size-lists.tsx`, `app/canvas/share/share_list.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

On `/canvas/edit/<id>` the whole document scrolls. The editor wrapper is padded (`p-4`) and the component list is `h-[calc(100vh-2rem)]`, the full window height minus padding, but it sits under the 57px header. So the page is always one header taller than the window (at 1280×600: 657px of content in a 600px window). When the canvas has more blocks than fit, the canvas and the header scroll together with the document, and the component list is pinned with `sticky top-4`.

### Impact

The editor feels like a long web page rather than a workspace. Scrolling the page moves the toolbar out of view and drags the component list along, and part of the list is always hidden below the window.

## Solution

### Approach

Make the editor a fixed workspace: the header plus a canvas section that fills exactly the rest of the window and shrinks with it.

- In the root layout, let the content area shrink to the space under the header (`min-h-0` on the flex child), so a page can fill it with `h-full`. Pages taller than that still overflow and scroll the document as before.
- In the editor, the section is `h-full overflow-hidden`. The white page sits in its own scroll area (`flex-1 overflow-auto`), and the component list fills the section height and scrolls on its own.
- Print must still show the whole page, so the fixed heights and overflow are undone with `print:` variants.

Alternative: size the editor with `h-[calc(100dvh-57px)]`. That hard-codes the header height, so any header change would bring the scroll back.

### Acceptance criteria

- [x] On the editor the document never scrolls (horizontally or vertically); the header stays in place.
- [x] The canvas section is exactly the window height minus the header, and shrinks when the window gets shorter.
- [x] A canvas taller than the window scrolls inside its own area; on a narrow window it scrolls sideways there too, and nothing is cut off.
- [x] Drag and drop between the two columns still works.
- [x] Printing still shows the whole page with no clipping and no editor chrome.

### Implementation notes

- `app/layout.tsx`: the content area under the header is now `min-h-0 flex-grow`. It used to grow to fit its page, so `h-full` inside it could never be smaller than the content. Pages that use `min-h-full` (landing, dashboard) still grow past it and scroll the document as before.
- `app/canvas/mixed-size-lists.tsx`:
  - The editor root is `flex h-full gap-2 overflow-hidden p-4`.
  - The white page sits in a scroll area (`min-w-0 flex-1 overflow-auto`). It is centered with `mx-auto w-fit` and is at least the area's height (`min-h-full`), as before.
  - The component list is a fixed-width column on the right that stretches to the section height (details in [69](69-block-picker-scrolls-sideways.md)).
  - The extra `flex gap-2` wrapper and the `justify-center` on the root are gone. On wide screens the page is centered in the space left of the component list, rather than the two being centered as a pair.
- Print: the root gets `print:block print:h-auto print:overflow-visible` and the scroll area gets `print:overflow-visible`, so nothing is clipped. The component list stays `print:hidden`.
- `app/canvas/share/share_list.tsx`: the share page root was `h-full overflow-y-scroll justify-center`. With the content area no longer growing, a long CV scrolled inside that box, and the centering pushed its top out of reach (155px cut off at 1280×600). It is now `min-h-full justify-center`: centered when the CV is short, growing and scrolling the document when it is long, as before. This also removes its always-visible empty inner scrollbar.
- Keyboard dragging with Space and arrow keys only moves a block into the other column if a block there is on screen. That's how `@hello-pangea/dnd` works. The old page-scrolling layout had the same limit (checked with the change stashed), so it is not a regression.
- Left as is: the root wrapper is still `h-full`, so on long pages the sticky header is limited to the first screen, exactly as before. Real printing of a CV longer than one sheet wasn't checked; see [13](13-editor-no-page-boundary.md) and [40](40-print-output-unpolished.md).

### Verification

- Environment:
  - As in [68](68-header-menus-hide-scrollbar.md), protected pages were tested through a local relay to Supabase, with `next dev` pointed at it and the test account logged in.
  - Window sizes were emulated with CDP. Classic 15px scrollbars were on.
  - A test canvas got five large blocks by clicking samples. It was deleted afterwards.
- Before, at 1280×600: the document was 657px tall in a 600px window.
- After:
  - 1280×600: the document is 600px and doesn't scroll. The section spans exactly 57px (header bottom) to 600px.
  - The 1231px canvas scrolls inside its 511px area. Wheel scrolling over the canvas moves only that area; the window and the component list stay put.
  - 1280×400: the section is 57–401px, and the bottom of the page can be reached by scrolling the canvas area.
  - 1000×700: the canvas area is 527px wide and scrolls sideways over the 795px page. Both edges can be reached; the component list keeps its width; the document doesn't scroll.
  - 1920×1080: everything fits, the page is centered, and nothing scrolls except the component list. Screenshot checked at 1280×700.
- Drag and drop:
  - Mouse: with the canvas scrolled 400px, dragging "Example Corp" into the empty right column moved it, and it was still there after a reload.
  - Keyboard: with the canvas at the top, Space, Right arrow, Space moved "Journal Article" to the right column.
- Clicking a canvas block opens the "Set values" panel (full height, 9 fields). Escape closes it, and no scroll lock is left behind.
- Print media emulation:
  - The header and component list are hidden.
  - The root, scroll area and page all have visible overflow and the full content height (724px). No ancestor of the page clips it.
- Other pages:
  - Landing at 1280×800: the document is 1057px, the same as before, and the footer sits on the bottom edge when scrolled to the end.
  - Landing at 1280×1400: no scroll, and the footer is on the bottom edge.
  - Dashboard at 1280×600: fills the window exactly. At 1280×400 it scrolls the document normally and the background covers the whole page.
  - Share page at 1280×600: the document scrolls (910px), the top isn't cut off, and the last block is reachable. At 1280×1400 the CV is centered (246px above and below) with no scroll.
- `npx tsc --noEmit` is clean. `next lint` shows only existing warnings.

## Log

- 2026-12-15 — Opened from a user request: the editor page should not scroll; only the canvas should.
- 2026-12-15 — Made the content area shrinkable and the editor a fixed-height section with its own scroll areas. Found and fixed the share page cutting off its top under the new layout.
- 2026-12-15 — Verified sizes, drag and drop, edit panel, print media and other pages in the browser.
- 2026-12-15 — Committed in 9c9df7e.
