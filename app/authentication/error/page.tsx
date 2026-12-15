/** @format */

import Link from 'next/link'

import { AuthCard } from '../auth-card'
import { Button } from '@/components/ui/button'

export default function ErrorPage() {
    return (
        <AuthCard
            title='Something went wrong'
            description='The link may have expired or already been used. Try logging in again.'
        >
            <div className='flex flex-col gap-3'>
                <Button asChild className='h-10 w-full'>
                    <Link href='/authentication/login'>Back to login</Link>
                </Button>
                <Button asChild variant='outline' className='h-10 w-full'>
                    <Link href='/'>Go to home page</Link>
                </Button>
            </div>
        </AuthCard>
    )
}
