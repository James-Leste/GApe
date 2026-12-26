# 23 – Editor has no undo and doesn't show whether changes are saved

| Field | Value |
| --- | --- |
| Status | Rejected |
| Priority | P2 |
| Area | Canvas editor |
| Owner | — |
| Depends on | [33](33-fake-save-button.md) |
| Related | [28](28-block-delete-unsafe.md), [67](67-inconsistent-action-feedback.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `components/ui/headerMenu.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Moves are saved as soon as a drag ends, edits are saved on submit, and deletes take effect at once. None of this is shown to the user, and nothing can be undone.

### Impact

Users don't know whether their work is saved, and one wrong delete or drag can't be reversed.

## Solution

### Approach

Show a small save-status label in the toolbar: "Saving…", "All changes saved", or "Couldn't save – retry". Add undo for at least delete, ideally as an "Undo" action in the delete confirmation toast, and optionally for moves.

### Acceptance criteria

- [ ] The toolbar always shows the current save status.
- [ ] A deleted block can be restored from the confirmation toast for a few seconds.
- [ ] Save errors are shown to the user, not only logged to the console.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Rejected by the user for now: every drag and drop is already saved automatically in the background, and the Save button ([33](33-fake-save-button.md)) is intentionally a reassurance only.
