# 31 – Edits only appear after saving, followed by a full reload

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P2 |
| Area | Edit panel |
| Owner | — |
| Depends on | — |
| Related | [29](29-edit-panel-loses-edits-on-invalid-save.md) |
| Files | `app/canvas/mixed-size-lists.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The block on the canvas doesn't change while the user types. After saving, `initMap` fetches every block again, one request per block, and rebuilds both columns.

### Impact

Users can't see how their text fits until they save, and the whole canvas flickers on every save.

## Solution

### Approach

Keep the form values in state and render the selected block from them while editing. After saving, update that one block in local state instead of reloading everything.

### Acceptance criteria

- [ ] The block on the canvas updates as the user types.
- [ ] Saving doesn't reload or flicker the other blocks.
- [ ] Cancelling restores the original content.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
