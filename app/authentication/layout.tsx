/** @format */

import { LayoutGrid, Printer, Share2 } from 'lucide-react'

import { cn } from '@/lib/utils'

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className='grid min-h-full bg-customeBG1 lg:grid-cols-2'>
            <BrandPanel />
            <main className='flex items-center justify-center px-4 py-10 sm:px-8'>
                <div className='w-full max-w-sm'>{children}</div>
            </main>
        </div>
    )
}

function BrandPanel() {
    return (
        <aside className='hidden flex-col justify-center gap-10 border-r border-customeBorder/50 bg-customeBG2 px-12 py-10 lg:flex xl:px-20'>
            <div className='flex max-w-md flex-col gap-3'>
                <h2 className='text-3xl font-semibold leading-tight text-customeText2'>
                    Build a one-page CV in minutes.
                </h2>
                <p className='text-customeText2/80'>
                    Pick blocks for your profile, education, work and
                    projects, arrange them on a page, then share a link or
                    print it.
                </p>
            </div>
            <PagePreview />
            <ul className='flex flex-col gap-3 text-sm text-customeText2'>
                <li className='flex items-center gap-2'>
                    <LayoutGrid className='h-4 w-4 text-customeText1' />
                    Drag and drop blocks into a two-column layout
                </li>
                <li className='flex items-center gap-2'>
                    <Share2 className='h-4 w-4 text-customeText1' />
                    Share your page with a single link
                </li>
                <li className='flex items-center gap-2'>
                    <Printer className='h-4 w-4 text-customeText1' />
                    Print it when you need a paper copy
                </li>
            </ul>
        </aside>
    )
}

function PagePreview() {
    return (
        <div
            aria-hidden
            className='w-full max-w-sm rounded-xl border border-customeBorder/60 bg-white p-3 shadow-md'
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
                'flex flex-col gap-1.5 rounded-md border border-slate-200 p-2',
                tall ? 'h-28' : 'h-16'
            )}
        >
            <div className='flex items-center gap-1.5'>
                <div
                    className={cn(
                        'rounded-sm',
                        avatar
                            ? 'h-7 w-6 bg-customeBG2'
                            : 'h-3 w-3 bg-customeText1/30'
                    )}
                />
                <div className='h-2 w-1/2 rounded-full bg-customeText2/70' />
            </div>
            <div className='h-1.5 w-full rounded-full bg-slate-200' />
            <div className='h-1.5 w-5/6 rounded-full bg-slate-200' />
            {tall && (
                <>
                    <div className='h-1.5 w-full rounded-full bg-slate-200' />
                    <div className='h-1.5 w-2/3 rounded-full bg-slate-200' />
                </>
            )}
        </div>
    )
}
