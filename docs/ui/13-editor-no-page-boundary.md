# 13 – Editor doesn't show where the single page ends

| Field | Value |
| --- | --- |
| Status | Implemented 90e10ee |
| Priority | P0 |
| Area | Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [14](14-blocks-truncate-text-silently.md), [40](40-print-output-unpolished.md), [70](70-editor-page-scrolls-as-a-whole.md), [75](75-editor-page-top-edge-invisible.md), [78](78-page-warning-depends-on-display-scale.md) |
| Files | `app/canvas/mixed-size-lists.tsx` |
| Updated | 2026-12-16 |

## Problem

### Description

GApe is a one-page tool, but the canvas is a white box that grows without limit (`min-w-[48rem] min-h-[100%]`). It has no paper size, no page outline and no marker for the end of the page. In the example printout (`readme_images/example.jpg`) the content fills about half the page, and nothing in the editor showed that.

### Impact

Users can't tell when they've gone past one page or how much space is left. They only find out when printing.

## Solution

### Approach

Render the canvas as a fixed-ratio sheet, A4 (210 × 297 mm) by default, optionally Letter. Scale it to fit the editor area. Draw a clear end-of-page line, and when content runs past it, show a warning such as "Content runs past one page".

### Acceptance criteria

- [x] The canvas has paper proportions and a visible edge.
- [x] Content past the page height is visibly marked, and a warning appears.
- [x] Print output matches the sheet shown in the editor (coordinate with [40](40-print-output-unpolished.md)).

### Implementation notes

- The sheet in `mixed-size-lists.tsx` is now `w-[210mm] min-h-[297mm]` (A4, about 794 × 1123px), with a 1px `ring-customeBorder` edge and a shadow instead of the old 2px border, which left too little room inside for the two 384px columns. It is shown at 1:1 and the canvas area scrolls; the page itself still doesn't.
- `PageEndMarker` draws a dashed line with an "End of page 1" tab at 297mm. A `ResizeObserver` on the sheet compares its height with the A4 height (`PAGE_HEIGHT_PX`); when content runs past it the line turns red, the area below gets a faint red stripe (`pointer-events-none`, so drops still work) and a sticky banner at the top of the canvas area says "Content runs past one page…".
- Print: `app/globals.css` already sets `@page { size: A4; margin: 0 }`. The marker, stripes, banner and drag handles are `print:hidden`; the ring, shadow, margin and min-height are dropped in print. The sheet keeps its 8px padding in print (the old `print:p-0` was removed) so blocks sit at the same place relative to the page as in the editor.
- Implemented in parallel with [15](15-block-click-drag-conflict.md), [16](16-new-blocks-always-added-to-left-column.md), [20](20-block-links-leave-editor.md) and [22](22-editor-missing-empty-and-loading-states.md) in separate worktrees, then merged.

### Verification

- `npx tsc --noEmit` passes; lint shows only existing warnings.
- Locally (dev server, test account, through a relay for Supabase because of the corporate proxy), at 1440 × 900: the sheet measured 793.7 × 1122.5px, both columns fit inside it, the marker sat at the bottom edge, and the document didn't scroll.
- Added blocks until one column reached 1168px: the sheet grew to 1184px, the line turned red, the stripes appeared below it, and the banner showed and stayed pinned at the top of the canvas area while scrolling. Screenshot checked.
- Emulated print at A4 width (794px): the sheet filled the page width with both columns inside, and the banner, marker, picker, header and handles were hidden.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-16 — Implemented in one batch with docs 13, 15, 16, 20 and 22 (parallel subagents in separate worktrees), merged and verified in the browser.
