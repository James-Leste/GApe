# 69 – The block picker scrolls sideways

| Field | Value |
| --- | --- |
| Status | Implemented 9c9df7e |
| Priority | P2 |
| Area | Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [17](17-block-picker-hard-to-scan.md), [70](70-editor-page-scrolls-as-a-whole.md), [72](72-info-block-content-spills-sideways.md) |
| Files | `app/canvas/mixed-size-lists.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The component list beside the canvas ("Click on the component that you would like to use.") has `overflow-y-auto`, which also makes it scroll horizontally. At 1280×600 it is 400px wide inside but its content is 416px wide, so it shows a horizontal scrollbar and the samples can be nudged sideways.

All blocks are 384px wide (`w-96`). The extra width comes from the large Info sample: its text and tag row run 24px past the block's right edge (tracked in [72](72-info-block-content-spills-sideways.md)). The panel's width is decided by its content, so it also grows by one scrollbar width once the samples load.

### Impact

The panel wobbles sideways when scrolled with a trackpad, and a horizontal scrollbar sits under the samples for no reason.

## Solution

### Approach

Make the panel exactly one block wide: a 384px (`w-96`) content column plus the panel's padding, border and a reserved scrollbar gutter (`scrollbar-gutter: stable`). Turn off horizontal scrolling (`overflow-x-hidden`), so a block whose content overflows can't widen the scroll area.

### Acceptance criteria

- [x] The component list never scrolls horizontally and has no horizontal scrollbar.
- [x] Its inner width is exactly one block (384px), and it doesn't change width while the samples load.
- [x] It still scrolls vertically through all samples, and clicking a sample still adds it to the canvas.

### Implementation notes

- The panel is now two layers:
  - The outer panel keeps the background, border and vertical padding. It is `overflow-y-auto overflow-x-hidden` with `[scrollbar-gutter:stable]`, and it is `shrink-0` so the canvas area never squeezes it.
  - The inner column is `box-content w-96 px-2 overflow-x-clip`: exactly one block wide, plus the 8px side padding that used to be on the panel.
- `overflow-x-clip` on the inner column clips anything that spills sideways, 8px past the block edge, so it never becomes scrollable overflow. `overflow-x-hidden` alone wasn't enough: the spill still left 16px that could be scrolled by script or by focus.
- The stable gutter means the panel is the same width before and after the samples load.
- The panel's height now comes from the editor section ([70](70-editor-page-scrolls-as-a-whole.md)) instead of `h-[calc(100vh-2rem)] sticky top-4`.
- The large Info sample still spills 24px past its own border, so its tags poke about 8px past the block edge inside the panel. That is a block bug, tracked in [72](72-info-block-content-spills-sideways.md).

### Verification

- Same environment as [70](70-editor-page-scrolls-as-a-whole.md): local dev server through the Supabase relay, test account, emulated 1280×600 window with classic scrollbars.
- Before: the panel was 400px wide inside, with content 416px wide.
- After:
  - The panel is 418.3px wide in total. Inside it is 400px: a 384px block plus 8px padding each side. Its scrollable width is 400px, so there is no horizontal overflow, and setting `scrollLeft` stays at 0.
  - Width is the same with the samples loaded and with them hidden (simulating the loading state).
  - Vertical scrolling covers all 10 samples (1979px of content).
  - Clicking the five large samples added five blocks to the canvas.
  - The panel keeps 418.3px at 1000, 1280 and 1920px wide windows.

## Log

- 2026-12-15 — Opened from a user request: the component list should not scroll horizontally and should be exactly one block wide.
- 2026-12-15 — Found the cause (Info sample spills 24px; opened [72](72-info-block-content-spills-sideways.md)). Fixed the panel width and clipping. Verified in the browser.
- 2026-12-15 — Committed in 9c9df7e.
