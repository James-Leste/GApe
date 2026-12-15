/** @format */
'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { MailCheck } from 'lucide-react'

import { emailSignup } from '../actions'
import { AuthCard, AuthLink, FormError, SubmitButton } from '../auth-card'
import { MIN_PASSWORD_LENGTH, safeNextPath, withNext } from '../utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PasswordInput } from '@/components/ui/password-input'

export default function RegisterPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const next = safeNextPath(searchParams.get('next'))
    const [error, setError] = useState<string | null>(null)
    const [confirmError, setConfirmError] = useState<string | null>(null)
    const [pending, setPending] = useState(false)
    const [sentTo, setSentTo] = useState<string | null>(null)

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        if (formData.get('password') !== formData.get('confirmpassword')) {
            setConfirmError('Passwords do not match.')
            return
        }
        setConfirmError(null)
        setError(null)
        setPending(true)
        try {
            const response = await emailSignup(formData)
            if (!response.success) {
                setError(response.message)
                setPending(false)
                return
            }
            if (response.userId) {
                toast.success(response.message)
                router.push(next ?? `/user/${response.userId}`)
                router.refresh()
                return
            }
            setSentTo(formData.get('email') as string)
            setPending(false)
        } catch {
            setError('Something went wrong. Please try again.')
            setPending(false)
        }
    }

    if (sentTo) {
        return (
            <AuthCard title='Check your email'>
                <div className='flex flex-col items-center gap-4 text-center'>
                    <MailCheck className='h-10 w-10 text-customeText1' />
                    <p className='text-sm text-customeText2'>
                        We sent a confirmation link to{' '}
                        <span className='font-medium'>{sentTo}</span>. Open
                        it to activate your account, then log in.
                    </p>
                    <Button asChild variant='outline' className='h-10 w-full'>
                        <Link href={withNext('/authentication/login', next)}>
                            Go to login
                        </Link>
                    </Button>
                </div>
            </AuthCard>
        )
    }

    return (
        <AuthCard
            title='Create your account'
            description='Sign up to start building and sharing your one-page CV.'
            footer={
                <>
                    Already have an account?{' '}
                    <AuthLink href={withNext('/authentication/login', next)}>
                        Log in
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
                            autoComplete='new-password'
                            minLength={MIN_PASSWORD_LENGTH}
                            aria-describedby='password-hint'
                            required
                        />
                        <p
                            id='password-hint'
                            className='text-xs text-muted-foreground'
                        >
                            At least {MIN_PASSWORD_LENGTH} characters.
                        </p>
                    </div>
                    <div className='flex flex-col gap-1.5'>
                        <Label htmlFor='confirmpassword'>
                            Confirm password
                        </Label>
                        <PasswordInput
                            id='confirmpassword'
                            name='confirmpassword'
                            autoComplete='new-password'
                            aria-invalid={confirmError ? true : undefined}
                            aria-describedby={
                                confirmError ? 'confirm-error' : undefined
                            }
                            onChange={() => setConfirmError(null)}
                            required
                        />
                        {confirmError && (
                            <p
                                id='confirm-error'
                                role='alert'
                                className='text-xs text-destructive'
                            >
                                {confirmError}
                            </p>
                        )}
                    </div>
                    <FormError message={error} />
                    <SubmitButton
                        pending={pending}
                        pendingLabel='Creating account…'
                    >
                        Sign up
                    </SubmitButton>
                </fieldset>
            </form>
        </AuthCard>
    )
}
