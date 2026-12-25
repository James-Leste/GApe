# 26 – Edit panel uses one-line text inputs for everything

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Edit panel |
| Owner | — |
| Depends on | [24](24-edit-form-raw-field-labels.md) |
| Related | [14](14-blocks-truncate-text-silently.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `components/ui/textarea.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Every field is `<Input type="text">`:

- Descriptions are long text squeezed into a single line.
- Images and logos are URL text fields, with no upload or preview.
- Dates are free text such as "Sep 2023 - Present", with no structure.

### Impact

Writing a paragraph in a one-line box is painful. Most users won't have a hosted image URL to paste. Date formats end up inconsistent across blocks.

## Solution

### Approach

Choose the input type from the field schema:

- Description: `Textarea` with a character counter, which also helps with [14](14-blocks-truncate-text-silently.md).
- Image or logo: upload to Supabase storage, with a preview and a URL fallback.
- Date range: start and end month pickers plus a "Present" checkbox, saved as formatted text.
- Email, phone, URL: the matching input types.

### Acceptance criteria

- [ ] Descriptions use a multi-line textarea.
- [ ] Images can be uploaded and previewed.
- [ ] Dates are entered in a structured way and displayed consistently.
- [ ] Email, phone and URL fields use the matching input types.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
