/** @format */
'use client'

import { FormEvent, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'

import { emailLogin } from '../actions'
import { AuthCard, AuthLink, FormError, SubmitButton } from '../auth-card'
import { safeNextPath, withNext } from '../utils'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PasswordInput } from '@/components/ui/password-input'

export default function LoginPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const next = safeNextPath(searchParams.get('next'))
    const [error, setError] = useState<string | null>(null)
    const [pending, setPending] = useState(false)

    useEffect(() => {
        if (searchParams.get('success')) {
            setTimeout(() => {
                toast.success('Email verified. You can log in now.')
            })
        }
    }, [searchParams])

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError(null)
        setPending(true)
        try {
            const response = await emailLogin(new FormData(event.currentTarget))
            if (!response.success) {
                setError(response.message)
                setPending(false)
                return
            }
            toast.success(response.message)
            router.push(next ?? `/user/${response.userId}`)
            router.refresh()
        } catch {
            setError('Something went wrong. Please try again.')
            setPending(false)
        }
    }

    return (
        <AuthCard
            title='Log in'
            description='Welcome back. Log in to edit and share your pages.'
            footer={
                <>
                    Don&apos;t have an account?{' '}
                    <AuthLink href={withNext('/authentication/register', next)}>
                        Sign up
                    </AuthLink>
                </>
            }
        >
            <form method='post' onSubmit={handleSubmit}>
                <fieldset disabled={pending} className='flex flex-col gap-4'>
                    <div className='flex flex-col gap-1.5'>
                        <Label htmlFor='email'>Email</Label>
                        <Input
                            id='email'
                            name='email'
                            type='email'
                            autoComplete='email'
                            placeholder='you@example.com'
                            autoFocus
                            required
                        />
                    </div>
                    <div className='flex flex-col gap-1.5'>
                        <Label htmlFor='password'>Password</Label>
                        <PasswordInput
                            id='password'
                            name='password'
                            autoComplete='current-password'
                            required
                        />
                    </div>
                    <FormError message={error} />
                    <SubmitButton pending={pending} pendingLabel='Logging in…'>
                        Log in
                    </SubmitButton>
                </fieldset>
            </form>
        </AuthCard>
    )
}
