/** @format */
'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

import { cn } from '@/lib/utils'
import {
    compareMonthYear,
    DateRange,
    emptyDateRange,
    formatDateRange,
    MonthYear,
    monthNames,
    parseDateRange,
} from './date-range'

const selectClassName =
    'h-10 min-w-0 rounded-md border border-input bg-paper px-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'

interface PickerValue {
    month: string
    year: string
}

function toPicker(value: MonthYear | null): PickerValue {
    return {
        month: value?.month == null ? '' : String(value.month),
        year: value ? String(value.year) : '',
    }
}

function fromPicker({ month, year }: PickerValue): MonthYear | null {
    if (!year) return null
    return { month: month === '' ? null : Number(month), year: Number(year) }
}

function yearOptions(range: DateRange) {
    const thisYear = new Date().getFullYear()
    const stored = [range.start?.year, range.end?.year].filter(
        (year): year is number => year !== undefined
    )
    const newest = Math.max(thisYear + 10, ...stored)
    const oldest = Math.min(1950, ...stored)
    return Array.from({ length: newest - oldest + 1 }, (_, i) => newest - i)
}

function MonthYearPicker({
    id,
    legend,
    value,
    onChange,
    years,
    yearRequired,
    disabled,
    yearRef,
}: {
    id?: string
    legend: string
    value: PickerValue
    onChange: (value: PickerValue) => void
    years: number[]
    yearRequired: boolean
    disabled?: boolean
    yearRef?: React.Ref<HTMLSelectElement>
}) {
    return (
        <div className='grid grid-cols-[2.5rem_1fr_1fr] items-center gap-1'>
            <span className='text-xs text-muted-foreground'>{legend}</span>
            <select
                id={id}
                aria-label={`${legend} month`}
                className={selectClassName}
                value={value.month}
                disabled={disabled}
                onChange={(e) => onChange({ ...value, month: e.target.value })}
            >
                <option value=''>Month</option>
                {monthNames.map((name, month) => (
                    <option key={name} value={month}>
                        {name.slice(0, 3)}
                    </option>
                ))}
            </select>
            <select
                ref={yearRef}
                aria-label={`${legend} year`}
                className={selectClassName}
                value={value.year}
                required={yearRequired && !disabled}
                disabled={disabled}
                onChange={(e) => onChange({ ...value, year: e.target.value })}
            >
                <option value=''>Year</option>
                {years.map((year) => (
                    <option key={year} value={year}>
                        {year}
                    </option>
                ))}
            </select>
        </div>
    )
}

/**
 * Start and end month pickers plus "Present", submitted as one formatted text
 * value under `name`. A stored value that can't be read is submitted
 * unchanged until the user picks a date.
 */
export function DateRangeField({
    id,
    name,
    defaultValue,
    required,
    className,
}: {
    id?: string
    name: string
    defaultValue?: string
    required?: boolean
    className?: string
}) {
    const original = typeof defaultValue === 'string' ? defaultValue : ''
    const parsed = useMemo(() => parseDateRange(original), [original])
    const initial = parsed ?? emptyDateRange
    const years = useMemo(() => yearOptions(initial), [initial])

    const [start, setStart] = useState(() => toPicker(initial.start))
    const [end, setEnd] = useState(() => toPicker(initial.end))
    const [present, setPresent] = useState(initial.present)
    const [touched, setTouched] = useState(false)
    const endYearRef = useRef<HTMLSelectElement>(null)

    const range: DateRange = {
        start: fromPicker(start),
        end: fromPicker(end),
        present,
    }
    const keepOriginal = !parsed && !touched
    const value = keepOriginal ? original : formatDateRange(range)

    const endBeforeStart =
        !present &&
        range.start !== null &&
        range.end !== null &&
        compareMonthYear(range.end, range.start) < 0

    useEffect(() => {
        endYearRef.current?.setCustomValidity(
            endBeforeStart ? 'The end date must be after the start date.' : ''
        )
    }, [endBeforeStart])

    const change =
        <T,>(setter: (value: T) => void) =>
        (value: T) => {
            setter(value)
            setTouched(true)
        }

    return (
        <div className={cn('grid gap-2', className)}>
            <MonthYearPicker
                id={id}
                legend='From'
                value={start}
                onChange={change(setStart)}
                years={years}
                yearRequired={
                    !keepOriginal &&
                    (!!required || !!start.month || !!end.year || present)
                }
            />
            <MonthYearPicker
                legend='To'
                value={end}
                onChange={change(setEnd)}
                years={years}
                yearRequired={!!end.month}
                disabled={present}
                yearRef={endYearRef}
            />
            <label className='flex items-center gap-2 text-sm'>
                <input
                    type='checkbox'
                    className='size-4 accent-primary'
                    checked={present}
                    onChange={(e) => change(setPresent)(e.target.checked)}
                />
                Present
            </label>
            {keepOriginal ? (
                <p className='text-xs text-muted-foreground'>
                    Saved as &ldquo;{original}&rdquo;. Pick dates to replace it.
                </p>
            ) : null}
            <input type='hidden' name={name} value={value} />
        </div>
    )
}
