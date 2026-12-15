/** @format */

'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Loader2, LayoutGrid, LogOut } from 'lucide-react'
import { toast } from 'sonner'

import { signout } from '@/app/authentication/actions'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function AccountMenu({
    email,
    userId,
}: {
    email: string
    userId: string
}) {
    const router = useRouter()
    const [signingOut, setSigningOut] = useState(false)

    const handleSignOut = async (event: Event) => {
        event.preventDefault()
        setSigningOut(true)
        const result = await signout()
        if (!result.success) {
            setSigningOut(false)
            toast.error(result.message)
            return
        }
        toast.success('You have been signed out.')
        router.push('/')
        router.refresh()
    }

    return (
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger
                aria-label='Account menu'
                className='size-10 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
            >
                <Image
                    height={40}
                    width={40}
                    alt=''
                    className='h-10 w-10 rounded-full'
                    src='/defualtAvatar.png'
                />
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-56'>
                <DropdownMenuLabel className='truncate font-normal text-muted-foreground'>
                    {email}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href={`/user/${userId}`}>
                        <LayoutGrid />
                        My canvases
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                    disabled={signingOut}
                    onSelect={handleSignOut}
                >
                    {signingOut ? (
                        <Loader2 className='animate-spin' />
                    ) : (
                        <LogOut />
                    )}
                    {signingOut ? 'Signing out…' : 'Sign out'}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
