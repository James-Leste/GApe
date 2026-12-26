# 75 – The top edge of the CV page is invisible in the editor

| Field | Value |
| --- | --- |
| Status | Implemented 593fd0f |
| Priority | P2 |
| Area | Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [13](13-editor-no-page-boundary.md), [78](78-page-warning-depends-on-display-scale.md) |
| Files | `app/canvas/mixed-size-lists.tsx` |
| Updated | 2026-12-16 |

## Problem

### Description

In the editor (`/canvas/edit/<id>`), the A4 sheet has a visible outline on the left, right and bottom, but none at the top. The sheet (`bg-paper … ring-1 ring-border`) sits flush against the top of its scroll container (`min-w-0 flex-1 overflow-auto`). The `ring` is a box shadow drawn outside the sheet, so the container clips it along the top edge. The top blocks seem to start straight from the grey background.

The bottom of the page already has a dashed line labelled "End of page 1" (`PageEndMarker`, from [13](13-editor-no-page-boundary.md)), but nothing marks where the page starts.

### Impact

Users can't see where the printable page begins, so the page looks cut off and the start and end of the page are marked inconsistently.

## Solution

### Approach

- Add a `PageStartMarker` at the top of the sheet: a dashed line in the same style as the end marker (`border-t-2 border-dashed border-primary/60`), with a "Start of page 1" tab (`bg-primary text-primary-foreground`, `text-xs font-medium`, rounded top, right-aligned).
- Put the tab outside the sheet, above its top edge (`bottom-full` of the line).
- Give the sheet a top margin so the tab and the top edge are not clipped by the scroll container. Remove the margin in print.
- The start marker is never red. Only the end marker changes color when content overflows.
- Hide it in print, like the end marker.

### Acceptance criteria

- [x] A dashed line marks the top edge of the sheet in the editor, matching the "End of page 1" line.
- [x] A "Start of page 1" tab sits above the sheet, outside it, styled like the "End of page 1" tab.
- [ ] Neither the line nor the tab is clipped by the scroll container, including when the overflow banner is shown. _Checked without the banner; the banner case is not observed (see Verification)._
- [x] The marker doesn't appear in print and doesn't change the printed layout.
- [x] Blocks inside the sheet don't move relative to the sheet.

### Implementation notes

- `app/canvas/mixed-size-lists.tsx`: new `PageStartMarker` next to `PageEndMarker`. It is a `top-0` dashed line with the same classes as the end marker in its non-overflow state (`border-t-2 border-dashed border-primary/60`, `z-10`, `print:hidden`). Its "Start of page 1" tab uses the same classes as the "End of page 1" tab and sits `bottom-full right-2`, so it rests on the line above the sheet.
- The sheet gets `mt-7` (28px), enough for the 20px tab, so the scroll container no longer clips the tab or the sheet's top ring. `print:mb-0` became `print:my-0`, so print layout is unchanged.
- The start marker has no overflow state, because overflow only happens at the bottom.
- Blocks are inside the sheet, so the margin moves the whole sheet and doesn't shift the blocks within it. The overflow check measures the sheet's own height, so it is unaffected.

### Verification

Tested on 2026-12-16 on the local dev server, signed in as the test account, on an empty test canvas at a 1280×800 viewport. The canvas was deleted afterwards.

- **Position:** the scroll container's top is at 73px and the sheet's at 101px, with a 28px margin. The sheet's top ring is no longer clipped. The "Start of page 1" tab spans 82–102px, inside the scroll container and above the sheet, resting on the dashed line exactly like the "End of page 1" tab rests on its line.
- **Style:** both tabs have the same computed styles: blue `rgb(30, 102, 245)` background, white 12px/500 text, `2px 6px` padding, `4px 4px 0 0` radius. Both lines are dashed `rgba(30, 102, 245, 0.6)` with the same border width.
- **Screenshot:** the dashed top line is visible across the sheet. The screenshot tool crops the right side where the tab is, so the tab's position was confirmed by measurement.
- **Print** (emulated print media): both markers have `display: none`, and the sheet's top and bottom margins are 0.
- **Not observed:** the overflow banner case. Adding blocks to reach overflow was blocked in this session. The banner is a normal-flow element above the sheet with `mb-2`, followed by the sheet's 28px margin, so the tab still has room below it.
- **Checks:** `tsc --noEmit` is clean, and `next lint` shows only the existing 17 warnings.

## Log

- 2026-12-16 — Opened at the user's request: the sheet has no visible top border.
- 2026-12-16 — Added `PageStartMarker` and the sheet's top margin. Verified position, style and print in the browser.
- 2026-12-16 — Committed in 593fd0f. Marked implemented.
