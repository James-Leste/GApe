# 33 – Save button reports success without saving anything

| Field | Value |
| --- | --- |
| Status | Rejected |
| Priority | P0 |
| Area | Header / Toolbar |
| Owner | — |
| Depends on | — |
| Related | [23](23-editor-no-undo-or-save-status.md) |
| Files | `components/ui/headerMenu.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The toolbar's Save button runs `toast.success('Saved successfully!')` and nothing else. Real saves happen elsewhere: drag changes save automatically, and block edits save when the edit form is submitted.

### Impact

It tells users something that may be false, for example after a failed save, and suggests unsaved work exists when the app actually saves automatically. Users learn not to trust the app's messages.

## Solution

### Approach

Remove the Save button and replace it with the automatic save-status label described in [23](23-editor-no-undo-or-save-status.md). If a manual Save is still wanted, it must actually save, or confirm that nothing is pending.

### Acceptance criteria

- [ ] No control claims to save without saving.
- [ ] Save status is shown truthfully.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Rejected by the user: the Save button is intentionally a reassurance only, because every drag and drop is already saved automatically in the background.
