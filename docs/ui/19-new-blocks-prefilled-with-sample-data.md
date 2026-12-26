# 19 – New blocks are filled with someone else's sample data

| Field | Value |
| --- | --- |
| Status | Rejected |
| Priority | P1 |
| Area | Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [25](25-edit-form-all-fields-required.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `templates` table in Supabase |
| Updated | 2026-12-16 |

## Problem

### Description

Adding a block copies the template's sample content (e.g. `john.doe@example.com`, "Led the development of a web application…") straight into the user's canvas.

### Impact

Users have to open every block and clear each field by hand. An unedited block looks finished, so sample data can end up in a real CV.

## Solution

### Approach

Create new blocks with empty fields and show the sample text as greyed-out placeholder text, both on the card and as input placeholders. Optionally open the edit panel right after adding a block.

### Acceptance criteria

- [ ] New blocks contain no sample values.
- [ ] Empty fields show greyed-out placeholder text in the editor, and nothing in print or on the share page.
- [ ] Optional: the edit panel opens automatically for a new block.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-16 — Rejected by the user.
