/** @format */

'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/utils/supabase/server'
import { MIN_PASSWORD_LENGTH } from './utils'

type UserResult =
    | { success: true; message: string; userId: string }
    | { success: false; message: string }

type SignupResult =
    | { success: true; message: string; userId: string | null }
    | { success: false; message: string }

function friendlyAuthError(message: string) {
    switch (message) {
        case 'Invalid login credentials':
            return 'Incorrect email or password.'
        case 'Email not confirmed':
            return 'Please confirm your email first. Check your inbox for the confirmation link.'
        default:
            return message
    }
}

function checkNewPassword(formData: FormData) {
    const password = formData.get('password') as string
    if (password.length < MIN_PASSWORD_LENGTH) {
        return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
    }
    if (password !== formData.get('confirmpassword')) {
        return 'Passwords do not match.'
    }
    return null
}

export async function emailLogin(formData: FormData): Promise<UserResult> {
    const supabase = await createClient()

    // type-casting here for convenience
    // in practice, you should validate your inputs
    const credentials = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
    }

    const { data, error } = await supabase.auth.signInWithPassword(credentials)

    if (error) {
        return { success: false, message: friendlyAuthError(error.message) }
    }

    return { success: true, message: 'Logged in.', userId: data.user.id }
}

export async function emailSignup(formData: FormData): Promise<SignupResult> {
    const passwordError = checkNewPassword(formData)
    if (passwordError) {
        return { success: false, message: passwordError }
    }

    const supabase = await createClient()

    const credentials = {
        email: formData.get('email') as string,
        password: formData.get('password') as string,
    }

    const { data, error } = await supabase.auth.signUp(credentials)

    if (error) {
        return { success: false, message: friendlyAuthError(error.message) }
    }

    return {
        success: true,
        message: 'Account created.',
        userId: data.session && data.user ? data.user.id : null,
    }
}

export async function signout(): Promise<
    { success: true } | { success: false; message: string }
> {
    const supabase = await createClient()

    const { error } = await supabase.auth.signOut()

    if (error) {
        return {
            success: false,
            message: 'Could not sign you out. Please try again.',
        }
    }

    revalidatePath('/', 'layout')
    return { success: true }
}
