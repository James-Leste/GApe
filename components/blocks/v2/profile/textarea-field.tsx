/** @format */
'use client'

import { useState } from 'react'

import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

/**
 * Multi-line input with a character counter. `softLimit` is about what fits
 * in the large block; longer text is still saved but ends in "…" on the card.
 */
export function TextareaField({
    id,
    name,
    defaultValue,
    placeholder,
    required,
    softLimit,
    className,
}: {
    id: string
    name: string
    defaultValue?: string
    placeholder?: string
    required?: boolean
    softLimit?: number
    className?: string
}) {
    const [length, setLength] = useState(defaultValue?.length ?? 0)
    const over = softLimit !== undefined && length > softLimit
    const counterId = `${id}-counter`

    return (
        <div className={cn('grid gap-1', className)}>
            <Textarea
                id={id}
                name={name}
                rows={5}
                className='resize-y bg-paper'
                placeholder={placeholder}
                required={required}
                defaultValue={defaultValue}
                aria-describedby={counterId}
                onChange={(e) => setLength(e.target.value.length)}
            />
            <p
                id={counterId}
                className={cn(
                    'text-right text-xs',
                    over ? 'text-destructive' : 'text-muted-foreground'
                )}
            >
                {softLimit === undefined
                    ? `${length} characters`
                    : `${length} / ${softLimit}`}
                {over ? ' · may be cut off on the card' : null}
            </p>
        </div>
    )
}
