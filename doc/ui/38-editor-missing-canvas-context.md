# 38 – Editor doesn't show the canvas name or a way back to the list

| Field | Value |
| --- | --- |
| Status | Implemented 6b5d3dd |
| Priority | P1 |
| Area | Header / Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [35](35-toolbar-on-wrong-pages.md), [36](36-account-menu-hover-only.md) |
| Files | `components/ui/headerMenu.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The editor doesn't show which canvas is open, and it has no link back to the user's canvas list. The only way back is through the hover-only account menu.

### Impact

Users with several canvases can't tell which one they're editing, and getting back to the list is awkward.

## Solution

### Approach

Add a breadcrumb to the left of the toolbar, such as "My canvases / <Canvas name>". Clicking the name could rename the canvas, which is optional.

### Acceptance criteria

- [x] The editor shows the canvas name.
- [x] A link returns to the canvas list in one click.

### Implementation notes

- The toolbar starts with a breadcrumb: "My canvases" (a link to `/user/<owner id>`) › canvas name. The name truncates when long, with the full name as a `title` tooltip, and shows "Untitled canvas" when empty.
- The name and owner come from the `canvas` table through the browser Supabase client (`select('name, userId')`).
- Renaming by clicking the name (optional in the approach) is not done.
- No change was needed in `app/canvas/edit/[canvasId]/page.tsx`.

### Verification

- The editor (`/canvas/edit/<id>`), the dashboard and `/canvas` could not be opened locally: behind the corporate proxy the Edge middleware cannot reach Supabase and redirects every protected page to login. Recheck this part on a Vercel preview.
- `npx tsc --noEmit` passes.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Added the "My canvases / <canvas name>" breadcrumb to the editor toolbar. Committed in 6b5d3dd.
