# 72 – The large Info block's content spills past its right edge

| Field | Value |
| --- | --- |
| Status | Implemented 240118e |
| Priority | P2 |
| Area | Blocks |
| Owner | — |
| Depends on | — |
| Related | [14](14-blocks-truncate-text-silently.md), [69](69-block-picker-scrolls-sideways.md) |
| Files | `components/blocks/v2/profile/info-block.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

In `InfoBlock_L` the top row (`flex flex-row gap-2 pb-2 border-b`) is not limited to the block's width. Its text column grows to fit the row of tags, which never wraps, so with the sample data the name, description and tags run 24px past the block's right edge (the block is 384px wide). None of the other blocks do this; it was found while measuring the component list for [69](69-block-picker-scrolls-sideways.md).

### Impact

Tags and text poke out past the block's border, over the gap or the neighbouring column on the canvas, and in print. More or longer tags make it worse. In the component list it was the cause of the horizontal scrollbar.

## Solution

### Approach

Let the row and its text column shrink to the block (`min-w-0` on the column, `w-full` on the row). Following [14](14-blocks-truncate-text-silently.md) (fixed sizes, "…" for text that doesn't fit), the tags stay on one line and end in "…" when they don't all fit.

### Acceptance criteria

- [x] No content of the large Info block extends past its border, with the sample data or with many tags.
- [x] Tags that don't fit end in "…" inside the block.

### Implementation notes

- `InfoBlock_L` rewritten: the top row is `w-full shrink-0`, the photo `shrink-0`, and the text column `min-w-0 flex-1`, so the row can't grow past the block.
- The name truncates next to the website icon; the description uses `FillText` from [14](14-blocks-truncate-text-silently.md); the tags sit in one `truncate` line and each tag is `inline-flex`, so the line ends in "…" after the last tag that fits.
- Contact details are a small `Contact` component (icon plus a truncated value) in a two-column grid.
- The block's outer box is `overflow-hidden`, like every block after [14](14-blocks-truncate-text-silently.md).

### Verification

- With the sample data, the tags show as "JavaScript TypeScript React …" and the block is 384 × 236 with nothing outside its border.
- With every text field filled with long strings, nothing visible lies outside the border in the editor, the share page or print (same checks as [14](14-blocks-truncate-text-silently.md)). The tags couldn't be set from a script because the edit panel's rsuite tag input ignores programmatic values, so "many tags" was covered by the sample's tags, which already overflow the line.
- The component list no longer scrolls sideways because of this block ([69](69-block-picker-scrolls-sideways.md)).

## Log

- 2026-12-15 — Opened while measuring the component list for [69](69-block-picker-scrolls-sideways.md).
- 2026-12-15 — Fixed together with [14](14-blocks-truncate-text-silently.md); verified in the editor, share page and print.
