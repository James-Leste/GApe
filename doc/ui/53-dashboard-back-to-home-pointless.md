# 53 – "Back to Home" sends logged-in users to a Login/Register page

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P2 |
| Area | Dashboard |
| Owner | — |
| Depends on | — |
| Related | [58](58-landing-actions-equal-weight.md) |
| Files | `app/user/[userId]/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The dashboard has a "Back to Home" button that goes to `/`, the landing page. Even for logged-in users, that page only offers Login, Register and Canvas.

### Impact

Logged-in users land on a page with nothing for them to do, and have to find their way back.

## Solution

### Approach

Remove the button from the dashboard (the header logo already links home). Separately, make the landing page aware of logged-in users, see [58](58-landing-actions-equal-weight.md).

### Acceptance criteria

- [ ] The dashboard has no button that leads logged-in users to a page of login prompts.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
