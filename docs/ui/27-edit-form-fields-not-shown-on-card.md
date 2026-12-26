# 27 – Some editable fields never appear on the block

| Field | Value |
| --- | --- |
| Status | Rejected |
| Priority | P2 |
| Area | Edit panel / Blocks |
| Owner | — |
| Depends on | [24](24-edit-form-raw-field-labels.md) |
| Related | — |
| Files | `components/blocks/v2/profile/info-block.tsx`, `components/blocks/v2/profile/types.ts` |
| Updated | 2026-12-25 |

## Problem

### Description

The profile block's data has `title`, `linkedin`, `location` and `imageUrl` fields. The form lets users edit them, but `InfoBlock_L` and `InfoBlock_M` never display them. The block uses `image` for the photo, not `imageUrl`.

### Impact

Editing these fields seems to do nothing, so users start doubting that saving works at all.

## Solution

### Approach

For each block type, either display every editable field or remove the unused fields from the schema. Probably display `title` and `linkedin`, and merge `imageUrl` into `image`.

### Acceptance criteria

- [ ] Every field in the edit form affects the block's appearance.
- [ ] Each block type uses only one field for its image.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-25 — Rejected by user.
