# 52 – "Edit Profile" is a primary button that does nothing

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P2 |
| Area | Dashboard |
| Owner | — |
| Depends on | — |
| Related | [51](51-dashboard-wrong-focus.md) |
| Files | `app/user/[userId]/user-info.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The most prominent button on the page, "Edit Profile", only shows a "Coming Soon" warning toast.

### Impact

The main call to action on the page is a dead end, which wastes the user's attention and feels broken.

## Solution

### Approach

Remove the button until profile editing exists. If editing is planned soon, show it as a disabled secondary button labeled "Coming soon" instead.

### Acceptance criteria

- [ ] No primary-styled control leads to a "coming soon" message.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
