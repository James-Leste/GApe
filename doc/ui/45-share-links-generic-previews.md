# 45 – Shared links show generic previews

| Field | Value |
| --- | --- |
| Status | Open |
| Priority | P2 |
| Area | Share page |
| Owner | — |
| Depends on | — |
| Related | [46](46-social-share-options-broken.md) |
| Files | `app/canvas/share/[canvasId]/page.tsx`, `app/layout.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Every page uses the root page title "GApe" and the generic description. Share pages don't set their own title, description or preview image.

### Impact

A shared CV on LinkedIn, Slack or WhatsApp shows only "GApe", not the person's name, so fewer people click it.

## Solution

### Approach

Add `generateMetadata` to the share page. Use the profile block's name and title (or the canvas name) for the page title and description. Optionally generate a preview image.

### Acceptance criteria

- [ ] The share page's browser tab and link preview show the person's name or the canvas name.
- [ ] Social preview tags are present.

### Implementation notes

_Not started._

### Verification

_Not started._

## Log

- 2026-12-15 — Opened from UI review.
