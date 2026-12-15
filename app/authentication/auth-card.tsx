/** @format */

import Link from 'next/link'
import { ArrowLeft, Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'

export function AuthCard({
    title,
    description,
    children,
    footer,
}: {
    title: string
    description?: React.ReactNode
    children: React.ReactNode
    footer?: React.ReactNode
}) {
    return (
        <div className='flex flex-col gap-4'>
            <Link
                href='/'
                className='inline-flex w-fit items-center gap-1 text-sm text-customeText2/80 hover:text-customeText2'
            >
                <ArrowLeft className='h-4 w-4' />
                Back to home
            </Link>
            <div className='rounded-2xl border border-customeBorder/60 bg-white p-6 shadow-sm sm:p-8'>
                <div className='mb-6 flex flex-col gap-1.5'>
                    <h1 className='text-2xl font-semibold text-customeText2'>
                        {title}
                    </h1>
                    {description && (
                        <p className='text-sm text-muted-foreground'>
                            {description}
                        </p>
                    )}
                </div>
                {children}
            </div>
            {footer && (
                <p className='text-center text-sm text-customeText2'>
                    {footer}
                </p>
            )}
        </div>
    )
}

export function AuthLink({
    href,
    children,
}: {
    href: string
    children: React.ReactNode
}) {
    return (
        <Link
            href={href}
            className='font-medium text-customeText1 underline-offset-4 hover:underline'
        >
            {children}
        </Link>
    )
}

export function FormError({ message }: { message: string | null }) {
    if (!message) return null
    return (
        <p
            role='alert'
            className='rounded-md border border-destructive/40 bg-destructive/5 px-3 py-2 text-sm text-destructive'
        >
            {message}
        </p>
    )
}

export function SubmitButton({
    pending,
    pendingLabel,
    children,
}: {
    pending: boolean
    pendingLabel: string
    children: React.ReactNode
}) {
    return (
        <Button type='submit' disabled={pending} className='h-10 w-full'>
            {pending && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
            {pending ? pendingLabel : children}
        </Button>
    )
}
