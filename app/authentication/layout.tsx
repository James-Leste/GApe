/** @format */

import { Suspense } from 'react'
import { LayoutGrid, Printer, Share2 } from 'lucide-react'

import { PagePreview } from '@/components/page-preview'

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className='grid h-full grid-rows-1 bg-background lg:grid-cols-2'>
            <BrandPanel />
            <main className='flex overflow-y-auto px-4 py-10 sm:px-8'>
                <div className='m-auto w-full max-w-sm'>
                    {/* The forms read the URL query, which needs a boundary. */}
                    <Suspense>{children}</Suspense>
                </div>
            </main>
        </div>
    )
}

function BrandPanel() {
    return (
        <aside className='hidden flex-col justify-center gap-10 overflow-hidden border-r border-border bg-muted px-12 py-10 lg:flex xl:px-20'>
            <div className='flex max-w-md flex-col gap-3'>
                <h2 className='text-3xl font-semibold leading-tight text-foreground'>
                    Build a one-page CV in minutes.
                </h2>
                <p className='text-muted-foreground'>
                    Pick blocks for your profile, education, work and
                    projects, arrange them on a page, then share a link or
                    print it.
                </p>
            </div>
            <PagePreview className='[@media(max-height:767px)]:hidden' />
            <ul className='flex flex-col gap-3 text-sm text-foreground'>
                <li className='flex items-center gap-2'>
                    <LayoutGrid className='h-4 w-4 text-primary' />
                    Drag and drop blocks into a two-column layout
                </li>
                <li className='flex items-center gap-2'>
                    <Share2 className='h-4 w-4 text-primary' />
                    Share your page with a single link
                </li>
                <li className='flex items-center gap-2'>
                    <Printer className='h-4 w-4 text-primary' />
                    Print it when you need a paper copy
                </li>
            </ul>
        </aside>
    )
}
