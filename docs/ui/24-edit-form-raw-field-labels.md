# 24 – Edit panel labels are raw field names in capitals

| Field | Value |
| --- | --- |
| Status | Implemented 306efea |
| Priority | P1 |
| Area | Edit panel |
| Owner | — |
| Depends on | — |
| Related | [25](25-edit-form-all-fields-required.md), [26](26-edit-form-wrong-input-types.md), [27](27-edit-form-fields-not-shown-on-card.md) |
| Files | `app/canvas/mixed-size-lists.tsx`, `components/blocks/v2/profile/fields.ts`, `components/blocks/v2/profile/types.ts` |
| Updated | 2026-12-25 |

## Problem

### Description

The edit form is generated from `Object.keys(content)`, and each label is the key in capitals (`template_id.toUpperCase()`). Users see `DATERANGE`, `LOGOURL`, `IMAGEURL` and `HEYPERLINK` (a typo of "hyperlink"). Fields appear in whatever order they happen to be stored.

### Impact

The form looks like a database admin screen. Users can't tell what some fields mean, and related fields aren't grouped.

## Solution

### Approach

Define a field schema per block type: key, human label, input type, required or optional, placeholder, and order. Render the form from that schema instead of from the stored keys. Renaming `Heyperlink` in stored data is optional and needs a data migration.

### Acceptance criteria

- [x] Every field has a readable label, such as "Date range" or "Logo URL".
- [x] Fields appear in a logical, fixed order for each block type.
- [x] No typos or internal key names appear in the UI.

### Implementation notes

- New `components/blocks/v2/profile/fields.ts`:
  - `BlockField` has `key`, `label`, `type`, `required` and an optional `placeholder`. The order of a block's array is the order the form shows.
  - `FieldInputType` is `'text' | 'textarea' | 'image' | 'dateRange' | 'email' | 'tel' | 'url' | 'tags'`.
  - `blockFields` holds the fields for `Info`, `Education`, `Work`, `Project` and `Publication`, keyed by `template_name`. Each list is typed against the matching props interface in `types.ts`, so a misspelt key fails type-checking.
  - `getBlockFields(templateName, content)` returns the schema fields the stored block has, in schema order, followed by any stored keys the schema doesn't know, labelled from the key (`someKey` becomes "Some key").
- `app/canvas/mixed-size-lists.tsx` keeps `selectedFields: BlockField[]` instead of `selectedTemplate: string[]`. The block click handlers call `getBlockFields(block.template_name, content)`, and the form renders `field.label` and `field.placeholder`. The tag input is chosen by `field.type === 'tags'` instead of by key name.
- Decisions:
  - Only fields the block already stores are shown. Every input is still `required` (doc 25 changes that), so showing schema fields the block lacks would force users to fill fields they never had.
  - Unknown stored keys still appear, because `updateBlock` replaces the whole `content` and dropping them from the form would delete them on save.
  - The stored key `Heyperlink` is not renamed. It is labelled "Project link", so no data migration is needed.
- Left for other docs:
  - The `type` and `required` values aren't used for rendering yet. Every field is still a required `type='text'` input. [25](25-edit-form-all-fields-required.md) will use `required`, and [26](26-edit-form-wrong-input-types.md) will use `type`.
  - The profile block has both `image` ("Photo") and `imageUrl` ("Alternative photo"), and only `image` is displayed. Merging them is [27](27-edit-form-fields-not-shown-on-card.md).

### Verification

- `npx tsc --noEmit` passes. In a fresh worktree it first reports missing types for `.png` imports in `app/canvas/scripts/data.ts`, until `next build` or `next dev` generates `next-env.d.ts`. That file is unrelated to this change.
- `npm run lint` passes with only the existing warnings in other files. `npm run build` succeeds. `fields.ts` passes `prettier --check`. `mixed-size-lists.tsx` already failed `prettier --check` on `main`, so it wasn't reformatted.
- Ran `getBlockFields` in Node on sample content for all five block types (keys in shuffled order, plus one unknown key):
  - Fields come out in schema order with readable labels.
  - No stored key is lost, and the unknown key is labelled "Extra thing key".
  - No label is all caps or a raw key such as `Heyperlink`, `logoUrl` or `dateRange`.
- Browser: signed in as the test account on `next dev -p 3024`. The login succeeded and redirected to `/user/<id>`, but the middleware sent it back to `/authentication/login?next=…`. This is the corporate-proxy problem described in `test-account.mdc`, so the edit panel could not be opened in the browser here.

## Log

- 2026-12-15 — Opened from UI review.
- 2026-12-25 — Started on branch `fix/ui-24-edit-form-labels`.
- 2026-12-25 — Added the per-block field schema in `fields.ts` and rendered the edit form from it.
- 2026-12-25 — Verified with tsc, lint, build and a Node check of `getBlockFields`. Browser check blocked by the proxy middleware issue.
- 2026-12-25 — Merged in [PR #57](https://github.com/James-Leste/GApe/pull/57) as 306efea.
