# 29 – Edit panel can close and lose edits when a save fails validation

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P0 |
| Area | Edit panel |
| Owner | — |
| Depends on | — |
| Related | [25](25-edit-form-all-fields-required.md), [31](31-edit-panel-no-live-preview.md) |
| Files | `app/canvas/mixed-size-lists.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

"Save changes" is wrapped in `<SheetClose asChild>`, so clicking it closes the panel while the form submits. If a required field is empty, the browser cancels the submit, but the panel may already be closing, and the typed values are lost. Saving also doesn't confirm success.

### Impact

Users lose their edits without any message, the worst kind of data loss in a form.

## Solution

### Approach

Remove `SheetClose` from the Save button. Close the panel in code only after `updateBlock` succeeds. If it fails, keep the panel open and show the error. Disable Save while the request runs.

### Acceptance criteria

- [ ] The panel stays open when validation or saving fails, and the typed values are kept.
- [ ] The panel closes only after a successful save, with a short confirmation.
- [ ] Save shows a pending state.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
