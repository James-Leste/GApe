# 43 – Viewers can drag blocks around on the share page

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Share page |
| Owner | — |
| Depends on | — |
| Related | [42](42-share-page-developer-banner.md), [21](21-block-hover-layout-shift.md) |
| Files | `app/canvas/share/share_list.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The share page reuses the editor's drag-and-drop setup, so viewers can rearrange blocks; nothing is saved. A "Reset" button puts them back. Blocks still have hover borders and editor click handlers, which suggests they can be edited.

### Impact

Viewers get confused, and the CV can look messy once someone drags things around. A shared CV should be a clean, read-only document.

## Solution

### Approach

Render the share page with a read-only layout: no drag-and-drop, no hover styles, no click handlers. Share block components with the editor, but pass a flag such as `interactive={false}`. Remove the Reset button. This also removes about 900 duplicated lines in `share_list.tsx`.

### Acceptance criteria

- [ ] Blocks on the share page can't be dragged or clicked.
- [ ] No hover styling suggests they can be edited.
- [ ] The share page doesn't duplicate the editor's code.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
