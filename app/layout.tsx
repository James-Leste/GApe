/** @format */

import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import UserInfo from '@/components/ui/userInfo'
import HeaderMenu from '@/components/ui/headerMenu'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'

const geistSans = localFont({
    src: './fonts/GeistVF.woff',
    variable: '--font-geist-sans',
    weight: '100 900',
})
const geistMono = localFont({
    src: './fonts/GeistMonoVF.woff',
    variable: '--font-geist-mono',
    weight: '100 900',
})

export const metadata: Metadata = {
    title: 'GApe',
    description:
        'GApe (Get A Page Easily), an interactive design tool for creating one-page content such as a curriculum vitae or leaflets for both personal and commercial use.',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang='en' suppressHydrationWarning className='h-full'>
            <body
                className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased w-full h-full`}
            >
                <TooltipProvider delayDuration={300}>
                    <div className='flex flex-col h-full'>
                        <HeaderMenu>
                            <UserInfo />
                        </HeaderMenu>
                        <div className='min-h-0 flex-grow'>{children}</div>
                    </div>
                </TooltipProvider>

                <Toaster closeButton />
            </body>
        </html>
    )
}
