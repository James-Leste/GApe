/** @format */
import { redirect } from 'next/navigation'

import { createClient } from '@/utils/supabase/server'

export default async function CanvasPage() {
    const supabase = createClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()

    redirect(user ? `/user/${user.id}` : '/authentication/login')
}
