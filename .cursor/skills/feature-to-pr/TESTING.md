# Testing a change in a GApe worktree

## Setup

- Run `npm ci` in the worktree. It needs its own `node_modules`.
- Link the env file with `ln -s ../../.env.local .env.local`. Keep it a link: it holds secrets, so no copies.
- Use a free port for the dev server, and stop the server when done.

## Static checks

- `npx next build` and `npx tsc --noEmit`.
- `npx eslint --no-eslintrc -c .eslintrc.json <changed files>`. Inside a worktree the build skips lint, because the parent folder has a second ESLint config. On Vercel the same lint errors fail the build.
- `npx prettier --check <changed files>`. Some files already had warnings; fix only the lines you changed.
- If `tsc` reports a missing page under `.next/types`, it is a leftover from a deleted test page. Build again.

## In the browser

- **Protected pages:** behind the corporate proxy, `/canvas/edit/<id>` and `/user/<id>` redirect to login even when signed in. To test the editor, render it on a temporary page under `app/canvas/share/`, and delete that page afterwards. `/`, `/authentication/*` and `/canvas/share/*` work normally. Note this limit in the doc's `Verification`.
- **Database:** the local app uses the live Supabase project. Intercept `/rest/v1/` requests and answer from memory, so tests write nothing.
- **Sign-in:** see `.cursor/rules/test-account.mdc`.
- **Dragging:** synthetic mouse input can miss. Dispatch `mousedown` on the block, `mousemove` and `mouseup` on `window`.
- **Hover:** use real mouse movement. React ignores a dispatched `pointerover` that comes from an element it manages.
- **Animation:** measure positions on every frame at normal speed. A paused frame doesn't show whether it is smooth. Check `prefers-reduced-motion` too; turning off Windows "Animation effects" sets it.
- **Chrome fails to start:** it happens now and then. Retry.

When a check fails, run it against `main` as well. If it fails there too, the test or an older problem is the cause, not the change.
