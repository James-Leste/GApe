# 51 – Dashboard puts account details above the user's canvases

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P2 |
| Area | Dashboard |
| Owner | — |
| Depends on | — |
| Related | [52](52-edit-profile-dead-button.md), [53](53-dashboard-back-to-home-pointless.md) |
| Files | `app/user/[userId]/page.tsx`, `app/user/[userId]/user-info.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The page heading is "User Information". The largest text on the page is the user's email, shown under it is their database ID, and the canvases come below that.

### Impact

The page's purpose, managing canvases, gets less attention than account details. Showing the raw ID means nothing to users.

## Solution

### Approach

Rename the page to "My canvases" and put the canvas list first. Move account details into a small header area or the account menu, and stop showing the ID.

### Acceptance criteria

- [ ] The page title and main content are about canvases.
- [ ] The raw user ID isn't shown.
- [ ] Account details are secondary.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
