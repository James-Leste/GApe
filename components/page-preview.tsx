/** @format */

import { cn } from '@/lib/utils'

export function PagePreview({ className }: { className?: string }) {
    return (
        <div
            aria-hidden
            className={cn(
                'w-full max-w-sm rounded-xl border border-border bg-paper p-3 shadow-md',
                className
            )}
        >
            <div className='grid grid-cols-2 gap-2'>
                <div className='flex flex-col gap-2'>
                    <PreviewBlock tall avatar />
                    <PreviewBlock />
                    <PreviewBlock tall />
                </div>
                <div className='flex flex-col gap-2'>
                    <PreviewBlock />
                    <PreviewBlock tall />
                    <PreviewBlock />
                </div>
            </div>
        </div>
    )
}

function PreviewBlock({
    tall = false,
    avatar = false,
}: {
    tall?: boolean
    avatar?: boolean
}) {
    return (
        <div
            className={cn(
                'flex flex-col gap-1.5 rounded-md border border-border p-2',
                tall ? 'h-28' : 'h-16'
            )}
        >
            <div className='flex items-center gap-1.5'>
                <div
                    className={cn(
                        'rounded-sm',
                        avatar
                            ? 'h-7 w-6 bg-accent'
                            : 'h-3 w-3 bg-primary/30'
                    )}
                />
                <div className='h-2 w-1/2 rounded-full bg-foreground/70' />
            </div>
            <div className='h-1.5 w-full rounded-full bg-secondary' />
            <div className='h-1.5 w-5/6 rounded-full bg-secondary' />
            {tall && (
                <>
                    <div className='h-1.5 w-full rounded-full bg-secondary' />
                    <div className='h-1.5 w-2/3 rounded-full bg-secondary' />
                </>
            )}
        </div>
    )
}
