# 49 – Deleting a canvas has no confirmation

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P0 |
| Area | Dashboard |
| Owner | — |
| Depends on | — |
| Related | [28](28-block-delete-unsafe.md), [54](54-canvas-list-hard-to-use.md) |
| Files | `app/user/[userId]/canvas-list.tsx`, `app/user/[userId]/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The red trash button in each row deletes the canvas immediately and permanently. It sits right next to the Share button.

### Impact

One misclick destroys a whole CV, with no way to get it back.

## Solution

### Approach

Open a confirmation dialog that names the canvas ("Delete '<name>'? This can't be undone."), with a red Delete button and a Cancel button. Optionally require typing the name for extra safety, or support soft delete with undo.

### Acceptance criteria

- [ ] Deleting a canvas always requires explicit confirmation.
- [ ] The confirmation shows the canvas name.
- [ ] The delete button is visually separated from the other actions.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
