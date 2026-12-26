# 34 – Icon-only buttons have no tooltips or accessible names

| Field | Value |
| --- | --- |
| Status | Implemented 6b5d3dd |
| Priority | P1 |
| Area | Header / Toolbar / Dashboard |
| Owner | — |
| Depends on | — |
| Related | [54](54-canvas-list-hard-to-use.md), [65](65-blocks-not-keyboard-accessible.md) |
| Files | `components/ui/icon-button.tsx`, `components/ui/tooltip.tsx`, `app/layout.tsx`, `components/ui/headerMenu.tsx`, `components/ui/sharing.tsx`, `components/ui/previewButton.tsx`, `app/user/[userId]/canvas-list.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

These buttons show only an icon, with no visible text, tooltip or `aria-label`:

- Toolbar: Save, Print, Share and Preview.
- Canvas list: Edit, Share and Delete.

### Impact

Sighted users have to guess what each button does, and screen readers announce just "button".

## Solution

### Approach

Give every icon-only button an `aria-label` and a tooltip with the same text. Consider adding a small shared `IconButton` component that requires a label, so new buttons can't skip it. Where there's room, show a text label too, e.g. "Share" next to the icon.

### Acceptance criteria

- [x] Every icon-only button has an accessible name.
- [x] Hovering or focusing shows a tooltip with that name.

### Implementation notes

- Added `components/ui/tooltip.tsx` (Radix tooltip, new dependency `@radix-ui/react-tooltip`) and `components/ui/icon-button.tsx`. `IconButton` requires a `label` and uses it for both the `aria-label` and the tooltip, so new icon buttons can't skip it.
- `TooltipProvider` (300ms delay) wraps the app in `app/layout.tsx`.
- Toolbar: Save, Print, Share and "Preview shared page". The preview icon is now lucide's `Eye` instead of an inline SVG.
- Canvas list: "Edit <name>", "Open shared page of <name>" and "Delete <name>". Edit and Share are now links styled as buttons, instead of a button nested inside a link.
- "Download PDF" ([41](41-no-pdf-download.md)) has a visible text label instead of an icon only.

### Verification

- Share page header: the Share button is announced as "Share", and hovering it shows the tooltip "Share". The avatar button is announced as "Account menu".
- The editor (`/canvas/edit/<id>`), the dashboard and `/canvas` could not be opened locally: behind the corporate proxy the Edge middleware cannot reach Supabase and redirects every protected page to login. Recheck this part on a Vercel preview.
- `npx tsc --noEmit` passes; `next lint` reports no new warnings.

## Log

- 2026-12-15 — Opened from UI review. Also covers the accessibility item about icon buttons without names.
- 2026-12-15 — Added `IconButton` with a required label and tooltip, and used it in the toolbar and the canvas list. Committed in 6b5d3dd.
