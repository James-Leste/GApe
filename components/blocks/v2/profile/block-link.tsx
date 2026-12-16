/** @format */
import type { ReactNode } from 'react'

export function BlockLink({
    href,
    label,
    className,
    children,
}: {
    href?: string | null
    label: string
    className?: string
    children: ReactNode
}) {
    const url = href?.trim()
    if (!url) return null

    return (
        <a
            href={url}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={label}
            title={label}
            onClick={(e) => e.stopPropagation()}
            className={className}
        >
            {children}
        </a>
    )
}
