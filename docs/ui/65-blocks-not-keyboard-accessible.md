# 65 – Blocks can't be used with a keyboard

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Accessibility / Canvas editor |
| Owner | — |
| Depends on | [15](15-block-click-drag-conflict.md) |
| Related | [34](34-icon-buttons-unlabeled.md), [36](36-account-menu-hover-only.md) |
| Files | `components/blocks/v2/profile/*.tsx`, `app/canvas/mixed-size-lists.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Blocks on the canvas and in the picker are clickable `div`s. They have no `role`, no `tabIndex` and no keyboard handlers, so they can't be focused or activated from the keyboard. The drag library does support keyboard dragging, but users can't discover it.

### Impact

Keyboard and screen-reader users can't add, edit or rearrange blocks, so the core product is inaccessible to them.

## Solution

### Approach

Picker items and block edit actions become real `<button>`s with accessible names, e.g. "Add Education block (large)" or "Edit Aalto University". Make the drag handle from [15](15-block-click-drag-conflict.md) focusable and give it instructions for keyboard dragging (space to lift, arrow keys to move).

### Acceptance criteria

- [ ] Every block action can be reached and triggered from the keyboard.
- [ ] Focus is clearly visible.
- [ ] Screen readers announce what each block action does.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
