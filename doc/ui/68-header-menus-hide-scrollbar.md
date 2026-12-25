# 68 – Opening a header menu hides the scrollbar and shifts the page

| Field | Value |
| --- | --- |
| Status | Implemented e3cffef |
| Priority | P1 |
| Area | Header |
| Owner | — |
| Depends on | — |
| Related | [36](36-account-menu-hover-only.md), [46](46-social-share-options-broken.md), [76](76-scrollbar-toggle-shifts-layout.md) |
| Files | `components/ui/account-menu.tsx`, `components/ui/sharing.tsx` |
| Updated | 2026-12-15 |

## Problem

### Description

Clicking the avatar in the navigation bar opens the account menu, and the page's scrollbar disappears while the menu is open. The page content jumps sideways when the menu opens and jumps back when it closes. Reported on the landing page and in the canvas editor. The Share menu in the editor and on the share page is built the same way.

Both menus use Radix `DropdownMenu`, which is modal by default: while open it locks page scrolling (via `react-remove-scroll`), which hides the scrollbar.

### Impact

The whole page visibly jumps every time a user opens or closes the account or Share menu. It looks broken, and the page can't be scrolled while a menu is open.

## Solution

### Approach

Make the header dropdowns non-modal (`modal={false}`), so opening them doesn't lock scrolling or touch the scrollbar. They still close on Escape and on outside clicks, and keep keyboard navigation.

Alternative: keep modal menus and reserve the scrollbar space with `scrollbar-gutter: stable`. That fights with the scroll lock's own padding compensation, so it's not the first choice.

### Acceptance criteria

- [x] Opening and closing the account menu doesn't change the scrollbar or shift the page, on every page that shows it.
- [x] The same holds for the Share menu in the editor and on the share page.
- [x] Both menus still open by click and keyboard, close on Escape and on an outside click, and their items still work.

### Implementation notes

- `AccountMenu` and `SocialShare` now render `<DropdownMenu modal={false}>`. Nothing else changed. These were the only two dropdowns in the app.
- In modal mode, Radix set `data-scroll-locked` and `pointer-events: none` on `<body>` while the menu was open. The 15px scrollbar disappeared and the content widened from 614.2px to 629.2px, which was the visible jump.
- In non-modal mode, Radix still closes the menu on Escape and on an outside click, keeps arrow-key navigation, and returns focus to the trigger. The page behind it stays scrollable and clickable, which is the usual behaviour for a header menu.
- Sign out keeps the menu open while it's pending ("Signing out…") because its `onSelect` calls `preventDefault`. This still works in non-modal mode.
- The editor's block edit panel (a `Sheet`) still locks scrolling while open. That one is a modal dialog, so the lock is intended and out of scope here.

### Verification

- `npx tsc --noEmit` is clean. `next lint` shows only the existing `<img>` warnings in block components.
- Environment: as noted in the test-account rule, Next.js middleware can't reach Supabase behind the corporate proxy. To test protected pages without touching app code, I ran a local relay on `localhost:54321` that forwards to Supabase through Node's proxy-aware fetch, and started `next dev` with `NEXT_PUBLIC_GAPE_STORAGE_SUPABASE_URL` pointing at it. I logged in as the test account through `/authentication/login`.
- Scripted check, run in the browser with the window at a fixed size so the page has a classic 15px scrollbar. Pages that don't scroll naturally got a temporary 1500px spacer so a scrollbar exists. For each menu, the script recorded scrollbar width, `data-scroll-locked`, the body's inline style, content left and width, and logo position. It then opened the menu with a pointer and closed it with Escape, and opened it with Enter and closed it with an outside click.
  - Without the fix, the editor showed scrollbar 15 → 0, a locked body and a 15px content shift. So the check detects the bug.
  - With the fix, nothing changed while the menu was open or after it closed. Both open and both close methods worked, and the items were correct on every page tested:
    - landing `/`, signed in: account menu;
    - editor `/canvas/edit/<id>`: account menu and Share;
    - dashboard `/user/<id>`: account menu;
    - share page `/canvas/share/<id>`, signed in: account menu and Share;
    - share page, signed out: Share. There is no account menu signed out.
    - `/authentication/login`, `/authentication/register` and `/error`: neither menu is shown, and no lock occurs;
    - `/canvas`: redirects to the dashboard (checked above).
- Real clicks:
  - Landing: the account menu opened, the screenshot shows the scrollbar still there, and measurements matched. "My canvases" navigated to the dashboard with no leftover lock.
  - Editor: Share opened with no change. "Copy link" ran and closed the menu. It showed the "Could not copy the link" toast because the embedded browser denies clipboard access to an unfocused tab. That's an environment limit; the menu item handler ran.
  - Dashboard: Sign out showed "Signing out…" in the open menu, then went to `/` with the "You have been signed out." toast and a "Login" link in the header. The body was never locked.
- Cleanup: deleted the temporary "Scrollbar test" canvas through the dashboard, and confirmed after a reload that it was gone.

## Log

- 2026-12-15 — Opened from a user report: clicking the avatar hides the scrollbar on the landing page and in the editor.
- 2026-12-15 — Reproduced in the editor: the modal Radix dropdown hides the 15px scrollbar and shifts content. Set `modal={false}` on the account and Share menus.
- 2026-12-15 — Verified on every page that renders the header, with scripted and real-click checks. Typecheck and lint pass.
- 2026-12-15 — Committed in e3cffef.
