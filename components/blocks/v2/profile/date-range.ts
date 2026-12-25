/** @format */

export const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
]

export interface MonthYear {
    /** 0-11, or null when only the year is known. */
    month: number | null
    year: number
}

export interface DateRange {
    start: MonthYear | null
    end: MonthYear | null
    present: boolean
}

export const emptyDateRange: DateRange = {
    start: null,
    end: null,
    present: false,
}

export function formatMonthYear({ month, year }: MonthYear) {
    return month === null ? `${year}` : `${monthNames[month]} ${year}`
}

/**
 * Same shape as the stored templates: "August 2015 - May 2019",
 * "June 2019 - Present", or just the start for a single date.
 */
export function formatDateRange({ start, end, present }: DateRange) {
    if (!start) return ''
    if (present) return `${formatMonthYear(start)} - Present`
    if (!end) return formatMonthYear(start)
    return `${formatMonthYear(start)} - ${formatMonthYear(end)}`
}

/** Compares by year, then month; a missing month counts as January. */
export function compareMonthYear(a: MonthYear, b: MonthYear) {
    return a.year - b.year || (a.month ?? 0) - (b.month ?? 0)
}

const presentWords = /^(present|now|current|currently|today|ongoing)$/i

function parseYear(text: string) {
    const year = Number(text)
    return year >= 1900 && year <= 2100 ? year : null
}

function parseMonthName(text: string) {
    const name = text.toLowerCase()
    if (name.length < 3) return null
    const month = monthNames.findIndex((month) =>
        month.toLowerCase().startsWith(name)
    )
    return month === -1 ? null : month
}

function parseMonthNumber(text: string) {
    const month = Number(text)
    return month >= 1 && month <= 12 ? month - 1 : null
}

export function parseMonthYear(text: string): MonthYear | null {
    const value = text.trim().replace(/[.,]+$/, '')
    let match = /^(\d{4})$/.exec(value)
    if (match) {
        const year = parseYear(match[1])
        return year === null ? null : { month: null, year }
    }
    // "Sep 2023", "Sept. 2023", "September, 2023"
    match = /^([a-z]+)\.?,?\s+(\d{4})$/i.exec(value)
    if (match) {
        const month = parseMonthName(match[1])
        const year = parseYear(match[2])
        return month === null || year === null ? null : { month, year }
    }
    // "09/2023", "9.2023"
    match = /^(\d{1,2})[/.](\d{4})$/.exec(value)
    if (match) {
        const month = parseMonthNumber(match[1])
        const year = parseYear(match[2])
        return month === null || year === null ? null : { month, year }
    }
    // "2023-09", "2023-09-01"
    match = /^(\d{4})[-/.](\d{1,2})(?:[-/.]\d{1,2})?$/.exec(value)
    if (match) {
        const month = parseMonthNumber(match[2])
        const year = parseYear(match[1])
        return month === null || year === null ? null : { month, year }
    }
    return null
}

function parseParts(startText: string, endText?: string): DateRange | null {
    const start = parseMonthYear(startText)
    if (!start) return null
    if (endText === undefined) return { start, end: null, present: false }
    if (presentWords.test(endText.trim())) {
        return { start, end: null, present: true }
    }
    const end = parseMonthYear(endText)
    return end ? { start, end, present: false } : null
}

/**
 * Reads free text such as "Sep 2023 - Present" or "2019–2023" back into a
 * range. Returns null when the text can't be read, so the caller can keep it.
 */
export function parseDateRange(text: string): DateRange | null {
    const value = text.trim()
    if (!value) return emptyDateRange

    const parts = value.split(/\s*(?:[–—]|\s-\s|\bto\b|\buntil\b)\s*/i)
    if (parts.length === 1) {
        const single = parseParts(value)
        if (single) return single
        // A bare hyphen, as in "2019-2023", also appears inside "2023-09".
        for (
            let i = value.indexOf('-');
            i !== -1;
            i = value.indexOf('-', i + 1)
        ) {
            const range = parseParts(value.slice(0, i), value.slice(i + 1))
            if (range) return range
        }
        return null
    }
    if (parts.length !== 2) return null
    return parseParts(parts[0], parts[1])
}
