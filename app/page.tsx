/** @format */

import Link from 'next/link'
import {
    ArrowRight,
    GripVertical,
    LayoutGrid,
    PencilLine,
    Share2,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { PagePreview } from '@/components/page-preview'
import { createClient } from '@/utils/supabase/server'

const steps = [
    {
        icon: LayoutGrid,
        title: 'Add blocks',
        description:
            'Choose blocks for your profile, education, experience, projects, publications and skills.',
    },
    {
        icon: PencilLine,
        title: 'Arrange and fill in',
        description:
            'Drag the blocks into a two-column page and fill in your details.',
    },
    {
        icon: Share2,
        title: 'Share or print',
        description:
            'Send a link to your page, or print it when you need a paper copy.',
    },
]

export default async function LandingPage() {
    const supabase = await createClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()

    return (
        <div className='flex min-h-full flex-col bg-background'>
            <section className='mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-2'>
                <div className='flex flex-col gap-6'>
                    <h1 className='text-4xl font-semibold leading-tight text-foreground sm:text-5xl'>
                        Build a one-page CV in minutes.
                    </h1>
                    <p className='max-w-xl text-lg text-muted-foreground'>
                        GApe (Get A Page Easily) lets you pick blocks for your
                        profile, education, work and projects, arrange them
                        on a page, then share a link or print it.
                    </p>
                    <div className='flex flex-wrap items-center gap-3'>
                        {user ? (
                            <Button asChild className='h-11 px-6'>
                                <Link href={`/user/${user.id}`}>
                                    Go to my canvases
                                    <ArrowRight className='ml-2 h-4 w-4' />
                                </Link>
                            </Button>
                        ) : (
                            <>
                                <Button asChild className='h-11 px-6'>
                                    <Link href='/authentication/register'>
                                        Get started
                                        <ArrowRight className='ml-2 h-4 w-4' />
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    variant='outline'
                                    className='h-11 border-border bg-card px-6 text-foreground hover:bg-accent hover:text-accent-foreground'
                                >
                                    <Link href='/authentication/login'>
                                        Log in
                                    </Link>
                                </Button>
                            </>
                        )}
                    </div>
                </div>
                <div className='mx-auto flex w-full max-w-sm flex-col gap-3 lg:mr-0'>
                    <PagePreview />
                    {/* Hidden from screen readers, like the preview itself. */}
                    <p
                        aria-hidden
                        className='flex items-center justify-center gap-1 text-sm text-muted-foreground'
                    >
                        <GripVertical className='h-4 w-4 text-primary' />
                        <span className='[@media(hover:none)]:hidden'>
                            Try it: drag a block to move it
                        </span>
                        <span className='hidden [@media(hover:none)]:inline'>
                            Try it: press and hold a block to move it
                        </span>
                    </p>
                </div>
            </section>

            <section
                aria-labelledby='how-it-works'
                className='border-t border-border bg-muted'
            >
                <div className='mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16'>
                    <h2
                        id='how-it-works'
                        className='text-2xl font-semibold text-foreground'
                    >
                        How it works
                    </h2>
                    <ol className='grid gap-6 md:grid-cols-3'>
                        {steps.map(({ icon: Icon, title, description }, i) => (
                            <li
                                key={title}
                                className='flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm'
                            >
                                <div className='flex items-center gap-3'>
                                    <span className='flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary'>
                                        <Icon className='h-5 w-5' />
                                    </span>
                                    <span className='text-sm font-medium text-muted-foreground'>
                                        Step {i + 1}
                                    </span>
                                </div>
                                <h3 className='text-lg font-semibold text-foreground'>
                                    {title}
                                </h3>
                                <p className='text-muted-foreground'>
                                    {description}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <footer className='mt-auto border-t border-border'>
                <div className='mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-6 text-sm text-muted-foreground'>
                    <span>GApe – Get A Page Easily</span>
                    <a
                        href='https://github.com/James-Leste/GApe'
                        target='_blank'
                        rel='noopener noreferrer'
                        className='underline-offset-4 hover:text-foreground hover:underline'
                    >
                        Source on GitHub
                    </a>
                </div>
            </footer>
        </div>
    )
}
