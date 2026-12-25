/** @format */

/** Whether a stored field has something to show. Blank strings count as empty. */
export function hasText(value: unknown) {
    return value != null && String(value).trim() !== ''
}

/** Non-blank tags. Stored `tags` can be an empty string instead of a list. */
export function filledTags(tags: unknown): string[] {
    return Array.isArray(tags) ? tags.filter(hasText) : []
}
