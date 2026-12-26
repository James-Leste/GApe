# 15 – Clicking a block and dragging it use the same gesture

| Field | Value |
| --- | --- |
| Status | Implemented 90e10ee |
| Priority | P0 |
| Area | Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [20](20-block-links-leave-editor.md), [65](65-blocks-not-keyboard-accessible.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `components/blocks/v2/profile/*.tsx` |
| Updated | 2026-12-16 |

## Problem

### Description

`StyledItem` spreads the drag-handle props over the whole block, and each block's root also has an `onClick` that opens the edit panel. Blocks have no visible drag handle, no move cursor and no hint. Only the profile block has `cursor-pointer`.

### Impact

Clicks become small accidental drags, and short drags can open the edit panel. Users can't tell that blocks can be moved or edited.

## Solution

### Approach

Add a visible drag handle (a grip icon that appears on hover in a corner) and pass `dragHandleProps` only to it. Keep click-to-edit on the block body, or add an explicit edit button. Show a pointer cursor and hover outline on every block.

### Acceptance criteria

- [x] Dragging only starts from the handle.
- [x] Clicking the block body always opens the edit panel and never starts a drag.
- [x] Every block type has the same hover hint and cursor.

### Implementation notes

- `Item` in `mixed-size-lists.tsx` no longer spreads `dragHandleProps` over the whole `StyledItem`. They go on a 24px grip handle (`GripVertical`) in the block's top-right corner, labelled "Drag to move block", with `cursor-grab`/`cursor-grabbing`. It shows on hover, on keyboard focus (with a focus ring) and while dragging, is always visible on touch screens (`hover: none`), and is hidden in print.
- The handle is a `div`, not a `button`: @hello-pangea/dnd ignores drags that start on interactive elements. It still gets `role="button"` and `tabIndex=0` from the drag props, so keyboard dragging (Space, arrows, Space) works.
- `StyledItem` got `position: relative` so the handle stays inside the block.
- All 10 block roots have `cursor-pointer` alongside the shared hover style from [21](21-block-hover-layout-shift.md).
- The share page still drags from the whole block; that's [43](43-share-page-not-read-only.md).

### Verification

- Locally, on a test canvas with 11 blocks: a mouse drag of 400px starting on a block body didn't move anything or open the edit panel; the same drag starting on the handle moved the block into the other column.
- Mousedown, a 3px wobble, mouseup and click on the body opened the "Set values" panel.
- Focusing the handle and pressing Space, Arrow Down, Space moved the block down one place.
- Every block in the canvas and picker reports `cursor: pointer`. Forced hover and keyboard focus showed the handle (screenshot checked).

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-16 — Implemented in one batch with docs 13, 15, 16, 20 and 22 (parallel subagents in separate worktrees), merged and verified in the browser.
