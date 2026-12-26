# 8 – Login and register inputs don't match the rest of the app

| Field | Value |
| --- | --- |
| Status | Implemented e9956b1 |
| Priority | P2 |
| Area | Authentication |
| Owner | — |
| Depends on | — |
| Related | [61](61-inconsistent-buttons.md), [60](60-competing-color-systems.md) |
| Files | `app/authentication/login/page.tsx`, `app/authentication/register/page.tsx`, `app/authentication/auth-card.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

The login and register forms use hand-styled `<input>` elements with square corners and black outlines, while the rest of the app uses the shared `Input` and `Label` components. The card is beige on a beige background, and the submit button is a fixed 64px wide (`w-16`).

### Impact

The authentication pages look like a different product, and the focus style doesn't match the rest of the app.

## Solution

### Approach

Use the shared `Input`, `Label` and `Button` components inside a white card with a soft border. Make the submit button full width and give it a fixed height.

### Acceptance criteria

- [x] All fields use `components/ui/input.tsx` (or `PasswordInput`) and `components/ui/label.tsx`.
- [x] The card is white with a rounded corner and a subtle `customeBorder` outline on the `customeBG1` page background.
- [x] The submit button is full width and 40px tall (`h-10`).
- [x] Inputs have `autoComplete` values so browsers and password managers fill them correctly.

### Implementation notes

- The card shell is `AuthCard` in `auth-card.tsx`.
- `h-10` overrides the button's default `h-fit py-0` size locally. The global button size problem is tracked in [61](61-inconsistent-buttons.md).

### Verification

- Screenshots of login and register at mobile and desktop widths show consistent fields and buttons.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Switched to shared components inside a new card shell.
- 2026-12-15 — Committed in `e9956b1`.
