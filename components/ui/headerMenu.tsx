/** @format */
'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronRight, FileDown, Printer, Save } from 'lucide-react'
import { usePathname } from 'next/navigation'

import { Button } from '@/components/ui/button'
import { IconButton } from '@/components/ui/icon-button'
import Share from '@/components/ui/sharing'
import { toast } from 'sonner'
import { PreviewButton } from './previewButton'
import { createClient } from '@/utils/supabase/client'

interface HeaderMenuProps {
    children?: React.ReactNode
}

interface CanvasSummary {
    name: string
    userId: string
}

function useCanvasSummary(canvasId: string) {
    const [canvas, setCanvas] = useState<CanvasSummary | null>(null)

    useEffect(() => {
        createClient()
            .from('canvas')
            .select('name, userId')
            .eq('id', canvasId)
            .maybeSingle()
            .then(({ data }) => setCanvas(data))
    }, [canvasId])

    return canvas
}

function printAs(title: string) {
    const previousTitle = document.title
    document.title = title
    window.addEventListener(
        'afterprint',
        () => {
            document.title = previousTitle
        },
        { once: true }
    )
    window.print()
}

function ToolBar({ canvasId }: { canvasId: string }) {
    const canvas = useCanvasSummary(canvasId)
    const title = canvas?.name || 'CV'

    const downloadPdf = () => {
        toast.info('Choose "Save as PDF" as the destination in the print dialog.')
        setTimeout(() => printAs(title), 300)
    }

    return (
        <div className='flex min-w-0 justify-between w-full items-center gap-4'>
            <nav
                aria-label='Breadcrumb'
                className='flex min-w-0 items-center gap-1 text-sm text-customeText2'
            >
                {canvas ? (
                    <>
                        <Link
                            href={`/user/${canvas.userId}`}
                            className='shrink-0 text-customeText2/70 underline-offset-4 hover:text-customeText2 hover:underline'
                        >
                            My canvases
                        </Link>
                        <ChevronRight className='h-4 w-4 shrink-0 text-customeText2/50' />
                        <span
                            aria-current='page'
                            className='truncate font-medium'
                            title={canvas.name}
                        >
                            {canvas.name || 'Untitled canvas'}
                        </span>
                    </>
                ) : null}
            </nav>
            <div className='flex shrink-0 gap-2 items-center'>
                <IconButton
                    label='Save'
                    variant='secondary'
                    onClick={() => toast.success('Saved successfully!')}
                >
                    <Save className='h-4 w-4' />
                </IconButton>
                <IconButton
                    label='Print'
                    variant='secondary'
                    onClick={() => printAs(title)}
                >
                    <Printer className='h-4 w-4' />
                </IconButton>
                <Button
                    variant='secondary'
                    className='h-10 gap-2 px-3 text-sm'
                    onClick={downloadPdf}
                >
                    <FileDown className='h-4 w-4' />
                    Download PDF
                </Button>
                <Share canvasId={canvasId} />
                <PreviewButton canvasId={canvasId} />
            </div>
        </div>
    )
}

export default function HeaderMenu({ children }: HeaderMenuProps) {
    const pathname = usePathname()
    const editCanvasId = pathname.match(/^\/canvas\/edit\/([^/]+)/)?.[1]
    const shareCanvasId = pathname.match(/^\/canvas\/share\/([^/]+)/)?.[1]

    return (
        <header className='sticky top-0 z-50 w-full border-border/40 bg-background/95 backdrop-blur border-b border-customeBorder supports-[backdrop-filter]:bg-background/70 print:hidden  flex justify-center'>
            <div className=' container flex h-14 items-center '>
                <div className='mx-4 gap-4  flex items-center justify-between w-full'>
                    <div className=' h-full pl-9 pr-9 flex flex-col justify-center items-center '>
                        <div className='text-customeText1 text-2xl font-semibold break-words'>
                            <a href='/'>GApe</a>
                        </div>
                    </div>
                    {editCanvasId && <ToolBar canvasId={editCanvasId} />}
                    {shareCanvasId && (
                        <div className='flex w-full justify-end'>
                            <Share canvasId={shareCanvasId} />
                        </div>
                    )}

                    <div className='w-10 h-10 flex justify-center mr-8'>
                        {children}
                    </div>
                </div>
            </div>
        </header>
    )
}
