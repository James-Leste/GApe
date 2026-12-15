/** @format */

'use client'

import * as React from 'react'

import { Button, type ButtonProps } from '@/components/ui/button'
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from '@/components/ui/tooltip'

export interface IconButtonProps extends ButtonProps {
    label: string
}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
    ({ label, ...props }, ref) => (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button ref={ref} size='icon' aria-label={label} {...props} />
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
        </Tooltip>
    )
)
IconButton.displayName = 'IconButton'

export { IconButton }
