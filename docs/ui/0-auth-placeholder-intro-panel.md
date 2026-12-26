# 0 – Login and register pages show placeholder text instead of a brand panel

| Field | Value |
| --- | --- |
| Status | Implemented e9956b1 |
| Priority | P1 |
| Area | Authentication |
| Owner | — |
| Depends on | — |
| Related | [8](8-auth-inputs-inconsistent-styling.md), [10](10-auth-pages-not-responsive.md), [56](56-landing-does-not-explain-product.md) |
| Files | `app/authentication/layout.tsx`, `app/authentication/login/page.tsx`, `app/authentication/register/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The left half of both the login and register pages renders the literal text "this is introduce image". It's a leftover placeholder for an image that was never added.

### Impact

The first screen a new user sees looks unfinished, and half the page is wasted. Nothing tells the user what GApe is or why they should sign up.

## Solution

### Approach

Replace the placeholder with a shared brand panel that explains the product. Render it from a layout shared by every page under `/authentication`, so login, register and the error page all match.

### Acceptance criteria

- [x] No placeholder text on any authentication page.
- [x] On large screens the left half has a headline, a one-sentence description, a visual of a two-column page, and three short feature points.
- [x] The panel is shared by all authentication pages, not copied into each one.
- [x] The panel is decorative and doesn't add noise for screen readers (the preview illustration is `aria-hidden`).

### Implementation notes

- Added `app/authentication/layout.tsx`, a Next.js route layout that renders `BrandPanel` plus a centered column for the page content.
- The preview is built from plain `div`s that mirror the editor's two-column layout of large and medium blocks. It avoids `readme_images/example.jpg`, which contains a real photo and phone number.
- Colors use the existing `custome*` palette (`customeBG2` panel, `customeText1`/`customeText2` text).

### Verification

- Checked `/authentication/login`, `/authentication/register` and `/authentication/error` in the browser at 1300px width: the panel renders on the left and the form on the right.
- `npx tsc --noEmit` and `next lint` pass.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Implemented shared auth layout with brand panel.
- 2026-12-15 — Committed in `e9956b1`.
