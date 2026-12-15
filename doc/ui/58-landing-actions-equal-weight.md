# 58 – Landing page buttons look equally important and ignore login state

| Field | Value |
| --- | --- |
| Status | In progress |
| Priority | P1 |
| Area | Landing page |
| Owner | Grok Build agent |
| Depends on | — |
| Related | [35](35-toolbar-on-wrong-pages.md), [53](53-dashboard-back-to-home-pointless.md), [56](56-landing-does-not-explain-product.md) |
| Files | `app/page.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Login, Register and Canvas are three buttons of nearly the same weight. "Canvas" goes to `/canvas`, which is blank, or to the login page when logged out. Logged-in users still see Login and Register.

### Impact

Visitors don't know which button to press. One of the three leads nowhere, and logged-in users get irrelevant options.

## Solution

### Approach

- Logged out: a primary "Get started" button (to Register) and a secondary "Log in" button.
- Logged in: a primary "Go to my canvases" button.
- Remove the "Canvas" button.

### Acceptance criteria

- [x] There is one clear primary action per state.
- [x] Logged-in users don't see Login or Register.
- [x] No button leads to a blank page.

### Implementation notes

- The page reads the user with `supabase.auth.getUser()` on the server, so the right buttons are in the first render.
- Logged out: "Get started" (filled, to `/authentication/register`) and "Log in" (outlined, to `/authentication/login`).
- Logged in: one "Go to my canvases" button to `/user/<id>`, the dashboard that lists the user's canvases.
- Removed the "Canvas" button. The actions are links (`Button asChild` + `Link`), not `router.push` handlers, so they work before hydration and can be opened in a new tab. The `console.log` calls went with them.
- Leftover: the header still shows its own "Login" link when logged out. That is the header's account area, out of scope here.

### Verification

- Dev server, logged in as the test account: the hero has only "Go to my canvases", linking to `/user/2672a560-…`.
- Logged out (request without cookies): the hero links are "Get started" → `/authentication/register` and "Log in" → `/authentication/login`. No link to `/canvas`.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-15 — Replaced the three equal buttons with one primary action per login state.
