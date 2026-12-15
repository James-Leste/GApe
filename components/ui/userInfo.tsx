/** @format */
import { createClient } from '@/utils/supabase/server'
import { AccountMenu } from '@/components/ui/account-menu'

export default async function UserInfo() {
    const supabase = createClient()

    const { data, error } = await supabase.auth.getUser()

    return (
        <div className='items-center flex'>
            <div className='text-customeText1'>
                {error || !data?.user ? (
                    <a href='/authentication/login'>Login</a>
                ) : (
                    <AccountMenu
                        email={data.user.email ?? ''}
                        userId={data.user.id}
                    />
                )}
            </div>
        </div>
    )
}
