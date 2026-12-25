# 30 – Deleting a medium profile block may leave it in the layout

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P0 |
| Area | Edit panel |
| Owner | — |
| Depends on | — |
| Related | [28](28-block-delete-unsafe.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `app/canvas/actions.ts` |
| Updated | 2026-12-15 |

## Problem

### Description

In `initMap`, the `onClick` for `InfoBlock_M` never calls `setColumnNumber(block.column)`, unlike every other block type. Delete then uses whatever column number was set last, or `-1`. `deleteBlock` removes the block row but filters the wrong column's ID list, leaving a dangling ID in the right one.

### Impact

The block may not disappear, may come back after a reload, or the column may hold a broken reference.

## Solution

### Approach

Set the column number in the `InfoBlock_M` handler. Better, remove the copy-pasted switch statement and build every block's click handler from one function so they can't drift apart. Consider looking up the block's column on the server inside `deleteBlock` instead of trusting the client.

### Acceptance criteria

- [ ] Deleting any block type, at any size, in either column removes it from the layout and from `blockColumn`.
- [ ] Every block type shares one click-handler code path.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
