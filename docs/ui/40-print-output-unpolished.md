# 40 – Printed CV includes browser headers and the private edit URL

| Field | Value |
| --- | --- |
| Status | Implemented 6b5d3dd |
| Priority | P1 |
| Area | Print / Export |
| Owner | — |
| Depends on | — |
| Related | [13](13-editor-no-page-boundary.md), [41](41-no-pdf-download.md) |
| Files | `app/globals.css`, `app/canvas/mixed-size-lists.tsx`, `components/ui/headerMenu.tsx`, `components/ui/sonner.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Print just calls `window.print()`. The app has no `@page` rule for paper size or margins, and the canvas uses `print:scale-95`. The example printout (`readme_images/example.jpg`) shows the browser's date and title header plus a footer with the private `/canvas/edit/<id>` URL. One print class has a typo (`print:w-ful`) and does nothing.

### Impact

The printed CV looks unprofessional and leaks the edit link. Its scale and margins vary by browser.

## Solution

### Approach

Add print CSS: `@page { size: A4; margin: 0 }` (or a small margin), so browsers drop their headers and footers by default. Remove the scaling hack, fix the typo, and make sure only the sheet prints. Print the share-page version rather than the editor, so editor-only styling never shows up.

### Acceptance criteria

- [ ] Printed output has no browser header or footer by default (Chrome, Firefox, Safari).
- [ ] The CV fills exactly one A4 page at the right scale.
- [x] No editor-only UI (hover borders, picker) appears in print.

### Implementation notes

- `app/globals.css` sets `@page { size: A4; margin: 0 }`. With no page margin, browsers have no room for their date, title and URL headers.
- Editor: the wrapper drops its background and padding in print. The sheet uses `print:w-full print:min-w-0 print:rounded-none print:border-0 print:p-0`. This fixes the `print:w-ful` typo and removes `print:scale-95`. The two 24rem columns (776px with the gap) fit A4's 794px width at full scale.
- Toasts are hidden in print, so the "Save as PDF" hint from [41](41-no-pdf-download.md) doesn't end up on the page.
- Print temporarily sets `document.title` to the canvas name, so any header a user turns back on shows the name rather than "GApe".
- Decision: print from the editor with clean print CSS instead of printing the share page. The share page has its own banner and "Reset" button, so printing it would need the same work.
- Leftover: a CV taller than one page flows onto a second page; there is no fit-to-page. Related to [13](13-editor-no-page-boundary.md).

### Verification

- Dev server: the compiled CSS contains `@page { size: a4; margin: 0px; }` and the new `print:` classes.
- Not checked: an actual print or PDF in Chrome, Firefox and Safari. Those two criteria stay unticked until someone prints a real CV.
- The editor (`/canvas/edit/<id>`), the dashboard and `/canvas` could not be opened locally: behind the corporate proxy the Edge middleware cannot reach Supabase and redirects every protected page to login. Recheck this part on a Vercel preview.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Added A4 print CSS, removed the scale hack and hid toasts in print. Committed in 6b5d3dd.
