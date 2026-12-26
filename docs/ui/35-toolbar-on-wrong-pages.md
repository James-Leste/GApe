# 35 – Editor toolbar appears on pages where it does nothing

| Field | Value |
| --- | --- |
| Status | Implemented 6b5d3dd |
| Priority | P2 |
| Area | Header / Toolbar |
| Owner | — |
| Depends on | — |
| Related | [38](38-editor-missing-canvas-context.md) |
| Files | `components/ui/headerMenu.tsx`, `app/canvas/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The toolbar shows when the path is `/canvas`, starts with `/canvas/edit`, or starts with `/blocks`. `/canvas` renders an empty page because its content is commented out, and there's no `/blocks` route at all. On `/canvas`, Print prints a blank page and Share shares that empty URL.

### Impact

Buttons that do nothing useful confuse users, and the blank `/canvas` page is a dead end reachable from the landing page.

## Solution

### Approach

Show the toolbar only on `/canvas/edit/*`. Redirect `/canvas` to the user's dashboard, or turn it into the canvas list. Remove the `/blocks` check.

### Acceptance criteria

- [x] The toolbar shows only in the editor.
- [x] `/canvas` no longer shows a blank page.

### Implementation notes

- `HeaderMenu` shows the toolbar only when the path matches `/canvas/edit/<id>`. The `/canvas` and `/blocks` checks are gone.
- `/canvas` is now a server component that redirects to `/user/<id>` (the dashboard), or to login when nobody is signed in.

### Verification

- Dev server: the landing page, the login page and the share page show no toolbar. The share page shows only its Share button.
- Logged out, `/canvas` redirects to `/authentication/login?next=%2Fcanvas`.
- The editor (`/canvas/edit/<id>`), the dashboard and `/canvas` could not be opened locally: behind the corporate proxy the Edge middleware cannot reach Supabase and redirects every protected page to login. Recheck this part on a Vercel preview.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Limited the toolbar to the editor and redirected `/canvas` to the dashboard. Committed in 6b5d3dd.
