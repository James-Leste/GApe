# 46 – Some share-menu options don't work

| Field | Value |
| --- | --- |
| Status | Implemented 6b5d3dd |
| Priority | P2 |
| Area | Share menu |
| Owner | — |
| Depends on | — |
| Related | [45](45-share-links-generic-previews.md), [68](68-header-menus-hide-scrollbar.md) |
| Files | `components/ui/sharing.tsx`, `components/ui/previewButton.tsx`, `components/ui/headerMenu.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

- "Instagram" only opens instagram.com, because Instagram has no web share URL.
- The LinkedIn link is assembled incorrectly: it adds a `text` parameter with the URL appended to it.
- The share URL is built by replacing `/edit/` with `/share/` in the current address, which only works in the editor.

### Impact

Users click Instagram and nothing useful happens, and the LinkedIn share may come out wrong.

## Solution

### Approach

Remove Instagram, or replace it with "Copy link" guidance. Use LinkedIn's plain `share-offsite/?url=` form. Build the share URL from the canvas ID, not by rewriting the address. Use the browser's native share sheet where available (`navigator.share`), which works best on mobile.

### Acceptance criteria

- [x] Every option in the share menu does something useful.
- [x] The LinkedIn share opens with the correct URL.
- [x] The native share sheet is used on mobile where supported.

### Implementation notes

- `SocialShare` takes a `canvasId`. `shareUrl()` builds `<origin>/canvas/share/<id>` and is also used by the preview button. The header passes the id from the editor or share path.
- Removed Instagram. LinkedIn uses the plain `share-offsite/?url=` form.
- When `navigator.share` exists, the menu starts with "Share via…", which opens the native share sheet. Cancelling it is ignored silently.
- "Copy URL" is now "Copy link", and its toast reads "Link copied to your clipboard."

### Verification

- Dev server, share page: the menu lists LinkedIn, X (Twitter), Facebook and Copy link. "Share via…" is hidden in the desktop browser, which has no `navigator.share`.
- With `window.open` stubbed, LinkedIn opened `https://www.linkedin.com/sharing/share-offsite/?url=http%3A%2F%2Flocalhost%3A3471%2Fcanvas%2Fshare%2F<id>`.
- Not tested on a phone.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Built share links from the canvas id, removed Instagram, fixed LinkedIn and added the native share sheet. Committed in 6b5d3dd.
