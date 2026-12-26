# 28 – Delete in the edit panel looks like Save and has no confirmation

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Edit panel |
| Owner | — |
| Depends on | — |
| Related | [23](23-editor-no-undo-or-save-status.md), [49](49-canvas-delete-no-confirmation.md), [79](79-canvas-not-synced-between-devices.md) |
| Files | `app/canvas/mixed-size-lists.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

In the panel's footer, "Delete" comes first, uses the same primary style as "Save changes", isn't red, and deletes immediately with no confirmation.

### Impact

Users can delete a block by mistake, and since there's no undo, its content is lost.

## Solution

### Approach

Style Delete as a destructive action (red outline or ghost) and move it away from Save, to the far left with Save on the right. Then add either a confirmation step or an "Undo" toast (see [23](23-editor-no-undo-or-save-status.md)).

### Acceptance criteria

- [ ] Delete is red and clearly separate from Save.
- [ ] Deleting needs a confirmation, or can be undone for a few seconds.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
