# 41 – No "Download PDF" option

| Field | Value |
| --- | --- |
| Status | Implemented 6b5d3dd |
| Priority | P2 |
| Area | Print / Export |
| Owner | — |
| Depends on | [40](40-print-output-unpolished.md) |
| Related | [13](13-editor-no-page-boundary.md) |
| Files | `components/ui/headerMenu.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The only export is the browser print dialog. Users must know to pick "Save as PDF" and adjust its settings themselves.

### Impact

Most people need a PDF CV to attach to job applications, and the current path is unclear and gives inconsistent results.

## Solution

### Approach

Add a "Download PDF" button. Simplest option: open the print dialog with the print CSS from [40](40-print-output-unpolished.md) and a hint to choose "Save as PDF". Better option: generate the PDF on the server (e.g. a headless browser rendering the share page) and download it directly.

### Acceptance criteria

- [x] A clearly labeled "Download PDF" action exists in the editor.
- [ ] The PDF is one A4 page that matches the editor.

### Implementation notes

- Took the simplest option: a "Download PDF" button with a visible label in the toolbar.
- It shows a toast telling the user to choose "Save as PDF" as the destination, then opens the print dialog 300ms later so the toast has rendered.
- `document.title` is set to the canvas name while printing (restored on `afterprint`), so the PDF's default file name is the canvas name.
- Server-side PDF generation is not done.

### Verification

- One-page output depends on the print CSS from [40](40-print-output-unpolished.md), which hasn't been checked in a real print yet.
- The editor (`/canvas/edit/<id>`), the dashboard and `/canvas` could not be opened locally: behind the corporate proxy the Edge middleware cannot reach Supabase and redirects every protected page to login. Recheck this part on a Vercel preview.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Added a "Download PDF" button that opens the print dialog with a hint and the canvas name as the file name. Committed in 6b5d3dd.
