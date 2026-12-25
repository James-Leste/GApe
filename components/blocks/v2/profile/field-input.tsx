/** @format */
'use client'

import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { DateRangeField } from './date-range-field'
import type { BlockField } from './fields'
import { ImageField } from './image-field'
import { TextareaField } from './textarea-field'

const autoComplete: Partial<Record<BlockField['type'], string>> = {
    email: 'email',
    tel: 'tel',
    url: 'url',
}

/** The edit form input for one schema field. Tags are handled by the caller. */
export function FieldInput({
    field,
    defaultValue,
    required,
    className,
}: {
    field: BlockField
    defaultValue?: string
    required?: boolean
    className?: string
}) {
    const props = {
        id: field.key,
        name: field.key,
        defaultValue,
        placeholder: field.placeholder,
        required,
        className,
    }
    switch (field.type) {
        case 'textarea':
            return <TextareaField {...props} softLimit={field.softLimit} />
        case 'image':
            return <ImageField {...props} />
        case 'dateRange':
            return (
                <DateRangeField
                    id={props.id}
                    name={props.name}
                    defaultValue={defaultValue}
                    required={required}
                    className={className}
                />
            )
        case 'email':
        case 'tel':
        case 'url':
            return (
                <Input
                    {...props}
                    type={field.type}
                    autoComplete={autoComplete[field.type]}
                    className={cn('bg-paper', className)}
                />
            )
        default:
            return (
                <Input
                    {...props}
                    type='text'
                    className={cn('bg-paper', className)}
                />
            )
    }
}
