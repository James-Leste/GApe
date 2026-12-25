# 24 – Edit panel labels are raw field names in capitals

| Field | Value |
| --- | --- |
| Status | Approved |
| Priority | P1 |
| Area | Edit panel |
| Owner | — |
| Depends on | — |
| Related | [25](25-edit-form-all-fields-required.md), [26](26-edit-form-wrong-input-types.md), [27](27-edit-form-fields-not-shown-on-card.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `components/blocks/v2/profile/types.ts` |
| Updated | 2026-12-15 |

## Problem

### Description

The edit form is generated from `Object.keys(content)`, and each label is the key in capitals (`template_id.toUpperCase()`). Users see `DATERANGE`, `LOGOURL`, `IMAGEURL` and `HEYPERLINK` (a typo of "hyperlink"). Fields appear in whatever order they happen to be stored.

### Impact

The form looks like a database admin screen. Users can't tell what some fields mean, and related fields aren't grouped.

## Solution

### Approach

Define a field schema per block type: key, human label, input type, required or optional, placeholder, and order. Render the form from that schema instead of from the stored keys. Renaming `Heyperlink` in stored data is optional and needs a data migration.

### Acceptance criteria

- [ ] Every field has a readable label, such as "Date range" or "Logo URL".
- [ ] Fields appear in a logical, fixed order for each block type.
- [ ] No typos or internal key names appear in the UI.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
