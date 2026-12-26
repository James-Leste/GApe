# 42 – Share page shows a developer-style banner to viewers

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P1 |
| Area | Share page |
| Owner | — |
| Depends on | — |
| Related | [43](43-share-page-not-read-only.md) |
| Files | `app/canvas/share/share_list.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The public share page starts with an alert that has a terminal icon and the text "Heads up! Here you could view the masterpiece and play around with it". The alert is fixed at 812px wide.

### Impact

Recruiters and other viewers see informal, developer-flavored text above the CV, which makes it look less professional.

## Solution

### Approach

Remove the banner. If the owner needs context, show a small "You're viewing the public version – Edit" bar only to the logged-in owner.

### Acceptance criteria

- [ ] Viewers see only the CV, plus minimal branding such as a "Made with GApe" footer.
- [ ] The owner optionally sees a small "Edit" link.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
