# 18 – A block's size can't be changed after adding it

| Field | Value |
| --- | --- |
| Status | Rejected |
| Priority | P2 |
| Area | Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [14](14-blocks-truncate-text-silently.md), [17](17-block-picker-hard-to-scan.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `app/canvas/actions.ts` |
| Updated | 2026-12-16 |

## Problem

### Description

Large or medium is fixed when a block is created (`isBig`). To switch, the user deletes the block and adds it again.

### Impact

Switching size throws away everything the user typed into the block.

## Solution

### Approach

Add a Large / Medium switch in the edit panel that updates `isBig` on the existing block and keeps its content.

### Acceptance criteria

- [ ] Size can be switched from the edit panel.
- [ ] Content is kept when switching.
- [ ] The layout updates immediately.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-16 — Rejected by the user.
