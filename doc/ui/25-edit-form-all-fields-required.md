# 25 – Every field in the edit panel is required

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Edit panel |
| Owner | — |
| Depends on | [24](24-edit-form-raw-field-labels.md) |
| Related | [29](29-edit-panel-loses-edits-on-invalid-save.md) |
| Files | `app/canvas/mixed-size-lists.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Every generated `<Input>` has `required`. Optional details such as minor, GPA, employment type or an X handle can't be left empty.

### Impact

Users type filler like "N/A" or "Not enclosed" (visible in the example printout) just to save, and that filler ends up in their CV.

## Solution

### Approach

Mark only the essential fields as required, using the field schema from [24](24-edit-form-raw-field-labels.md). Blocks should hide empty optional fields, including their icons, rather than show blank rows.

### Acceptance criteria

- [ ] Optional fields can be left empty.
- [ ] Empty optional fields, and their icons, don't appear on the card or in print.
- [ ] Required fields are marked clearly in the form.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
