# 36 – Account menu opens only on hover

| Field | Value |
| --- | --- |
| Status | Implemented 6b5d3dd |
| Priority | P1 |
| Area | Header |
| Owner | — |
| Depends on | — |
| Related | [12](12-header-stale-after-login.md), [37](37-sign-out-reports-success-early.md), [47](47-create-canvas-hidden-in-hover-card.md), [68](68-header-menus-hide-scrollbar.md) |
| Files | `components/ui/userInfo.tsx`, `components/ui/account-menu.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

"My Profile" and "Sign out" are inside a `HoverCard` that opens when the mouse hovers over the avatar, with a 0ms delay.

### Impact

On phones and tablets there is no hover, so users can't reach their profile or sign out. Keyboard users get inconsistent behavior, and the menu can close while the mouse moves toward it.

## Solution

### Approach

Replace the hover card with the existing `DropdownMenu` (Radix), which opens on click or tap and supports the keyboard. Give the avatar trigger an accessible name, e.g. "Account menu". Add a "My canvases" item.

### Acceptance criteria

- [x] The menu opens on click or tap and works with the keyboard.
- [x] The menu items are: email (shown as a label), "My canvases" or "My profile", and "Sign out".
- [x] The trigger has an accessible name.

### Implementation notes

- New client component `components/ui/account-menu.tsx` uses the existing Radix `DropdownMenu`. `userInfo.tsx` stays a server component: it reads the user and passes the email and id.
- The trigger is a button named "Account menu". The avatar image inside has `alt=""`.
- Items: the email as a label, "My canvases" (to `/user/<id>`) and "Sign out" ([37](37-sign-out-reports-success-early.md)).
- Leftover: when logged out the header still shows a plain "Login" link.

### Verification

- Dev server, test account: clicking the avatar opens the menu with "cursor@gape.com", "My canvases" (links to `/user/2672a560-…`) and "Sign out".
- Keyboard: Escape closes the menu and returns focus to the trigger; Enter on the trigger opens it and moves focus into the menu.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Replaced the hover card with a click and keyboard dropdown. Committed in 6b5d3dd.
