# 39 – Share icon is off-center in its button

| Field | Value |
| --- | --- |
| Status | Implemented 6b5d3dd |
| Priority | P2 |
| Area | Header / Toolbar |
| Owner | — |
| Depends on | — |
| Related | [34](34-icon-buttons-unlabeled.md) |
| Files | `components/ui/sharing.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The Share button (`size='icon'`) has no text, but its icon still has `mr-2`, which pushes it left of center.

### Impact

A small visual flaw that makes the toolbar look misaligned.

## Solution

### Approach

Remove `mr-2` from the icon, or add a visible "Share" label so the spacing makes sense.

### Acceptance criteria

- [x] The Share icon is centered and lines up with the other toolbar icons.

### Implementation notes

- Removed `mr-2` from the Share icon. The trigger is now an `IconButton` like the other toolbar buttons ([34](34-icon-buttons-unlabeled.md)).

### Verification

- Dev server, share page: the icon's center is 0px from the button's center.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Centered the Share icon. Committed in 6b5d3dd.
