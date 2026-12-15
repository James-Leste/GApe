/** @format */

import { LayoutGrid, Printer, Share2 } from 'lucide-react'

import { PagePreview } from '@/components/page-preview'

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
