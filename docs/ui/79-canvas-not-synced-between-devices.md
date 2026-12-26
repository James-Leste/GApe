# 79 – An open canvas doesn't show changes made on another device

| Field | Value |
| --- | --- |
| Status | Implemented 1a82089 |
| Priority | P2 |
| Area | Canvas editor |
| Owner | — |
| Depends on | — |
| Related | [28](28-block-delete-unsafe.md), [80](80-preview-illustration-is-static.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `app/canvas/use-canvas-sync.ts`, `app/canvas/scripts/animate-blocks.ts`, `app/canvas/actions.ts` |
| Updated | 2026-12-26 |

## Problem

### Description

The editor (`/canvas/edit/<id>`) loads a canvas once, when it opens. If the same canvas is open on two devices and a block is moved, added, edited or deleted on one, the other keeps showing the old version until it is reloaded.

The user wants the open canvas to receive the change and play a dragging animation from the old layout to the new one.

### Impact

- People who switch between devices see an outdated canvas.
- Saving a move writes the full block order of both columns. Dragging on an outdated canvas therefore overwrites the other device's changes, and can drop a block that was added there.

## Solution

### Approach

Use Supabase Realtime **Broadcast**. After a device saves a change, it sends an empty "changed" message on the channel `canvas:<id>`. The other devices reload the canvas from the database and animate to the new layout.

- One message is sent per finished change, although a move updates two rows.
- The message has no content. The database stays the only source of data, and its access rules still apply.
- It needs no change in Supabase.

Alternatives:

- **Webhooks** go from server to server, so a browser can't receive them.
- **Realtime database changes** (`postgres_changes`) would also catch edits made outside the app. They must be turned on for `blockColumn` and `blocks` first (they are currently off), and each move would arrive as two events.
- **Simulating a drag with the drag library** would stop the user from dragging meanwhile, and would trigger another save on the receiving device.

### Acceptance criteria

- [x] Moving a block on one device moves it on the other without a reload, within a column and across columns.
- [x] The moved block glides to its new place with a lifted look, and the other blocks slide aside.
- [x] Added, edited and deleted blocks also appear on the other device.
- [x] A change that arrives while the user is dragging waits until that drag ends.
- [x] The receiving device doesn't save anything back.
- [x] If both devices drop at the same time, both end up showing the saved order.
- [x] A failed reload leaves the canvas as it was, and the canvas catches up when it is shown again.
- [x] With "reduce motion" turned on, moved blocks are briefly highlighted instead of moving.
- [x] The animation is slow enough to follow, and plays when the canvas is on screen.

### Implementation notes

- `use-canvas-sync.ts`: joins the channel, sends the message after each saved change, and reloads on a message, on connecting or reconnecting, and when the tab becomes visible. Reloads wait for local changes to finish. Data fetched before a local change is thrown away and fetched again.
- `scripts/animate-blocks.ts`: compares block positions before and after the update and animates the difference over one second: pick up, glide, put down. It works out which blocks were really moved, so only those are lifted. Running animations end as soon as the user starts a drag.
- Windows "Animation effects" turned off counts as "reduce motion" in browsers, so blocks don't glide there. Turn it on under Settings > Accessibility > Visual effects.
- While the tab is hidden, updates wait until it is shown, so the animation isn't missed.
- `mixed-size-lists.tsx`: loading is split into `fetchColumns` (fetch) and `initMap` (show). Blocks are now fetched in one request instead of one each. If that request fails the load fails, where before a failed block silently went missing.
- `actions.ts`: added `getBlocksByIds`. `deleteBlock` now waits for the column update, so the message isn't sent before the delete is saved.
- Leftover: a save still overwrites the whole order, so the last one wins. If one device adds a block while another is mid-drag, the drop can still remove the new block from the canvas. Fixing that needs a database function that moves one block.
- Leftover: anyone who knows a canvas id can send "changed" messages on its channel. That only causes extra reloads. Private channels would prevent it, but need access rules in Supabase.
- Leftover: the share page doesn't update live.

### Verification

- **Two browsers:** two separate Chromium 146 browsers, both signed in with the test account, ran the full editor component on a temporary route, because the proxy blocks the auth middleware on `/canvas/edit/<id>`. Messages went through the real Supabase Realtime service. Block data was kept in memory by the test, so nothing was written to the database.
- 16 checks covered all the acceptance criteria and passed twice in a row. Drags used keyboard events sent to the drag library, not a mouse.
- **Animation at normal speed:** the moved block's position was recorded on every frame in the same two-browser setup. It took 997ms over 61 frames, with no step larger than 24px of the 392px distance. A hidden tab, "reduce motion", and starting a drag during the animation were also checked.
- **Database query:** the new `getBlocksByIds` query was run read-only against the real database, with three ids and with none.
- **Supabase settings:** Broadcast works on the project as it is. Subscribing to `postgres_changes` on `blockColumn` and `blocks` was refused, because it is not enabled.
- **Static checks:** `tsc --noEmit` passes. ESLint reports no errors on `app/canvas`, only existing warnings.
- **Not tested:** two physical devices, a real network drop (a failed reload was simulated), other browsers, and saves to the real database.

## Log

- 2026-12-26 — Opened at the user's request, with approval to implement it.
- 2026-12-26 — Found that database change events are off in Supabase but Broadcast works, and chose Broadcast.
- 2026-12-26 — Implemented on `feat/ui-79-live-canvas-sync` and verified with two browsers.
- 2026-12-26 — Merged in #61. The user saw no smooth animation: Windows animations were off on their computer, and the first version covered most of the distance in 0.2 seconds.
- 2026-12-26 — Slowed the animation down, made hidden tabs wait, and added a highlight for "reduce motion", on `fix/ui-79-smooth-sync-animation`.
- 2026-12-26 — The smoother animation was merged in #62 (`1a82089`).
