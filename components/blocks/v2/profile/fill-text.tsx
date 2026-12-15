/** @format */
'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

// Must sit in a flex column with a fixed height: the box takes the space left
// over, and the text ends in "…" on the last line that fits completely.
export function FillText({
    children,
    className,
    textClassName,
}: {
    children: React.ReactNode
    className?: string
    textClassName?: string
}) {
    const boxRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLParagraphElement>(null)
    const [lines, setLines] = useState<number>()

    useEffect(() => {
        const box = boxRef.current
        const text = textRef.current
        if (!box || !text) return

        const update = () => {
            const boxStyle = getComputedStyle(box)
            const available =
                box.clientHeight -
                parseFloat(boxStyle.paddingTop) -
                parseFloat(boxStyle.paddingBottom)
            const lineHeight = parseFloat(getComputedStyle(text).lineHeight)
            setLines(Math.max(1, Math.floor(available / lineHeight)))
        }

        update()
        const observer = new ResizeObserver(update)
        observer.observe(box)
        return () => observer.disconnect()
    }, [])

    return (
        <div
            ref={boxRef}
            className={cn('min-h-0 w-full flex-1 overflow-hidden', className)}
        >
            <p
                ref={textRef}
                className={cn('overflow-hidden break-words', textClassName)}
                style={{
                    display: '-webkit-box',
                    WebkitBoxOrient: 'vertical',
                    WebkitLineClamp: lines,
                }}
            >
                {children}
            </p>
        </div>
    )
}
