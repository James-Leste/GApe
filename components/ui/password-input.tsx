/** @format */
'use client'

import * as React from 'react'
import { Eye, EyeOff } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Input } from './input'

const PasswordInput = React.forwardRef<
    HTMLInputElement,
    Omit<React.ComponentProps<'input'>, 'type'>
>(({ className, ...props }, ref) => {
    const [visible, setVisible] = React.useState(false)

    return (
        <div className='relative'>
            <Input
                ref={ref}
                type={visible ? 'text' : 'password'}
                className={cn('pr-10', className)}
                {...props}
            />
            <button
                type='button'
                onClick={() => setVisible((v) => !v)}
                aria-label={visible ? 'Hide password' : 'Show password'}
                className='absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50'
            >
                {visible ? (
                    <EyeOff className='h-4 w-4' />
                ) : (
                    <Eye className='h-4 w-4' />
                )}
            </button>
        </div>
    )
})
PasswordInput.displayName = 'PasswordInput'

export { PasswordInput }
