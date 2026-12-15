/** @format */

export const MIN_PASSWORD_LENGTH = 6

export function safeNextPath(value: string | null): string | null {
    if (
        !value ||
        !value.startsWith('/') ||
        value.startsWith('//') ||
        value.startsWith('/\\')
    ) {
        return null
    }
    return value
}

export function withNext(path: string, next: string | null) {
    return next ? `${path}?next=${encodeURIComponent(next)}` : path
}
