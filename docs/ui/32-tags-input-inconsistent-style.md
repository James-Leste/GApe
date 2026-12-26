# 32 – Tags field looks different from the other fields

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P2 |
| Area | Edit panel |
| Owner | — |
| Depends on | — |
| Related | [60](60-competing-color-systems.md) |
| Files | `app/canvas/mixed-size-lists.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The tags field uses `TagInput` from rsuite, which brings its own CSS. All other fields use the app's own `Input` component. rsuite is pulled in only for this one field.

### Impact

The field looks out of place, and the extra library adds weight for one input.

## Solution

### Approach

Build a small tag input from the existing `Input` (Enter or comma adds a tag, × removes one), styled like the tags on the card. Then remove the rsuite dependency.

### Acceptance criteria

- [ ] The tags field matches the other fields.
- [ ] Tags can be added and removed with the keyboard.
- [ ] `rsuite` is removed from `package.json` if nothing else uses it.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
