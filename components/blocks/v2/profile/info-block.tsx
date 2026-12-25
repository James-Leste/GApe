/** @format */
import { Globe, Twitter, Github, Phone, Mail } from 'lucide-react'
import { ProfileCardProps } from './types'
import { FillText } from './fill-text'
import { BlockLink } from './block-link'
import { filledTags, hasText } from './has-text'

const fallbackPhoto =
    'https://btqhdgynogcvqgbwwste.supabase.co/storage/v1/object/public/GApe_public/block_user_assets/0.8377113559874916.png'

function Contact({
    icon: Icon,
    value,
}: {
    icon: typeof Phone
    value: string
}) {
    if (!hasText(value)) return null

    return (
        <div className='flex min-w-0 items-center gap-1'>
            <Icon className='w-4 shrink-0' />
            <span className='truncate'>{value}</span>
        </div>
    )
}

export function InfoBlock_L({
    onClick,
    blockData,
}: {
    onClick: () => void
    blockData: ProfileCardProps
}) {
    function Tag({ name }: { name: string }) {
        return (
            <div className='mr-2 h-[22px] px-0.5 py-1 bg-primary/5 rounded-sm border border-primary/30 justify-center items-center gap-2.5 inline-flex align-middle'>
                <div className='text-primary text-sm font-medium leading-[14px]'>
                    {name}
                </div>
            </div>
        )
    }

    const tags = filledTags(blockData.tags)
    const hasContacts = [
        blockData.phone,
        blockData.email,
        blockData.github,
        blockData.x,
    ].some(hasText)

    return (
        <div
            onClick={onClick}
            className='relative group w-canvas-block h-[236px] p-2 bg-paper rounded-lg border border-border flex flex-col gap-2 overflow-hidden hover:border-primary hover:shadow-md hover:ring-1 hover:ring-inset hover:ring-primary cursor-pointer'
        >
            <div
                className={`flex w-full shrink-0 flex-row gap-2 ${hasContacts ? 'pb-2 border-b' : ''}`}
            >
                {hasText(blockData.image) ? (
                    <img
                        src={blockData.image}
                        alt={`Photo of ${blockData.name}`}
                        className='w-28 h-36 shrink-0 rounded object-cover'
                        onError={(e) => {
                            e.currentTarget.src = fallbackPhoto
                        }}
                    />
                ) : null}
                <div className='flex h-36 min-w-0 flex-1 flex-col gap-1'>
                    <div className='text-xl font-semibold flex min-w-0 items-center gap-1'>
                        <span className='truncate'>{blockData.name}</span>
                        <BlockLink
                            href={blockData.url}
                            label='Open website'
                            className='shrink-0 text-sm'
                        >
                            <Globe className='w-4' aria-hidden />
                        </BlockLink>
                    </div>
                    <FillText textClassName='text-sm'>
                        {blockData.description}
                    </FillText>
                    {tags.length ? (
                        <div className='shrink-0 truncate'>
                            {tags.map((tag) => (
                                <Tag name={tag} key={tag}></Tag>
                            ))}
                        </div>
                    ) : null}
                </div>
            </div>
            {hasContacts ? (
                <div className='grid grid-cols-2 gap-x-2 gap-y-1 text-[12px] w-full px-2'>
                    <Contact icon={Phone} value={blockData.phone} />
                    <Contact icon={Mail} value={blockData.email} />
                    <Contact icon={Github} value={blockData.github} />
                    <Contact icon={Twitter} value={blockData.x} />
                </div>
            ) : null}
        </div>
    )
}

export function InfoBlock_M({
    onClick,
    blockData,
}: {
    onClick: () => void
    blockData: ProfileCardProps
}) {
    return (
        <div
            onClick={onClick}
            className='relative group w-canvas-block h-[140px] p-2 bg-paper rounded-lg border border-border flex flex-col overflow-hidden hover:border-primary hover:shadow-md hover:ring-1 hover:ring-inset hover:ring-primary cursor-pointer'
        >
            <div className='flex min-h-0 w-full flex-1 gap-2'>
                {hasText(blockData.image) ? (
                    <img
                        className='h-full w-24 shrink-0 rounded-xl object-cover'
                        src={blockData.image}
                        alt={`Photo of ${blockData.name}`}
                        onError={(e) => {
                            e.currentTarget.src = fallbackPhoto
                        }}
                    />
                ) : null}
                <div className='flex min-w-0 flex-1 flex-col'>
                    <div className='text-foreground text-xl font-semibold flex min-w-0 gap-1 items-center'>
                        <span className='truncate'>{blockData.name}</span>
                        <BlockLink
                            href={blockData.url}
                            label='Open website'
                            className='shrink-0 text-sm'
                        >
                            <Globe className='w-4' aria-hidden />
                        </BlockLink>
                    </div>
                    <FillText textClassName='text-sm'>
                        {blockData.description}
                    </FillText>
                    {hasText(blockData.phone) || hasText(blockData.email) ? (
                        <div className='flex shrink-0 justify-between gap-2 text-muted-foreground text-xs font-normal'>
                            <Contact icon={Phone} value={blockData.phone} />
                            <Contact icon={Mail} value={blockData.email} />
                        </div>
                    ) : null}
                </div>
            </div>
        </div>
    )
}
