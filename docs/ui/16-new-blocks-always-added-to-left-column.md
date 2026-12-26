# 16 – New blocks always go to the top of the left column, with no feedback

| Field | Value |
| --- | --- |
| Status | Implemented 90e10ee |
| Priority | P1 |
| Area | Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [17](17-block-picker-hard-to-scan.md), [67](67-inconsistent-action-feedback.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `app/canvas/actions.ts` |
| Updated | 2026-12-16 |

## Problem

### Description

`addBlockState` always passes `0` as the column, so every new block goes into the left column. There's an unused `getShortestColumn` helper. Clicking a block type shows no confirmation, no loading state and no scroll to the new block, and nothing blocks repeated clicks.

### Impact

The left column grows while the right stays empty, so users have to drag every block across. Double-clicks create duplicates, and users can't tell whether the click worked.

## Solution

### Approach

Add new blocks to the shorter column, or let the user choose by dragging from the picker into a column. Disable the picker item while the block is being added, then scroll to the new block and briefly highlight it.

### Acceptance criteria

- [x] New blocks go to the shorter column, or wherever the user drops them.
- [x] Repeated clicks during an add don't create duplicates.
- [x] The new block is scrolled into view and highlighted.

### Implementation notes

- `getShortestColumn` now measures each column on the page (from the top of its first block to the bottom of its last), falling back to block counts if a column can't be measured; ties go left. `addBlockState` passes that column to `addBlock`, which appends the block to the bottom of that column's list, so the stored `column` matches. The unused `addItem` that used the old helper was removed.
- A ref guards against repeated clicks; while adding, the picker list is `aria-busy`, `pointer-events-none` and dimmed, and a sonner toast shows "Adding block…", then "Block added" or an error.
- After the canvas reloads, `revealBlock` waits for the new block's element, scrolls it into view (instantly with reduced motion) and pulses a brand-colour ring with the Web Animations API, without changing layout.
- `app/canvas/actions.ts`: `insertBlockLocation` now reports failures; if placing the block fails, `addBlock` deletes the new block and returns nothing, so the client shows the error instead of a silent no-op.
- The picker's click handlers are created once, so `addBlockState` reads columns from a ref and the page, not from state.

### Verification

- Locally: three quick clicks on one sample added exactly one block; right after the first click the picker reported `aria-busy="true"` and `pointer-events: none`.
- Adding large, medium, medium, large, medium blocks gave column counts 1/0, 1/1, 1/2, 2/2, 2/3 — each block went to the column that was shorter by height at the time.
- For each of four more adds, the new block had a running highlight animation and ended up inside the visible canvas area (the canvas scrolled from 0 to 121 and 165px when needed), and the toast read "Block added".

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-16 — Implemented in one batch with docs 13, 15, 16, 20 and 22 (parallel subagents in separate worktrees), merged and verified in the browser.
