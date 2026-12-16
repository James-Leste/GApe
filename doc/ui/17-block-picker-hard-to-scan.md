# 17 – Block picker is a long, unlabeled list of full-size samples

| Field | Value |
| --- | --- |
| Status | Rejected |
| Priority | P1 |
| Area | Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [16](16-new-blocks-always-added-to-left-column.md), [18](18-block-size-cannot-be-changed.md), [69](69-block-picker-scrolls-sideways.md) |
| Files | `app/canvas/mixed-size-lists.tsx` |
| Updated | 2026-12-16 |

## Problem

### Description

The side panel shows 10 full-size sample blocks: a large and a medium version of each of 5 types. They have no labels such as "Education – Large" and no grouping. The only instruction is "Click on the component that you would like to use."

### Impact

Users scroll a long way and have to work out from sample content what each block is and how large and medium differ.

## Solution

### Approach

Show one compact entry per block type (icon plus name, such as "Profile", "Education" or "Work"), with a size choice (Large / Medium) when adding. A small thumbnail preview is optional.

### Acceptance criteria

- [ ] Each block type is listed once, with a name and icon.
- [ ] The size is a clear choice, not a second full sample.
- [ ] All entries fit without scrolling on a typical laptop screen.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-16 — Rejected by the user.
