/** @format */

'use client'

import { useEffect, useState } from 'react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { IconButton } from '@/components/ui/icon-button'
import {
    Facebook,
    Link,
    Linkedin,
    Share,
    Share2,
    Twitter,
} from 'lucide-react'
import { toast } from 'sonner'

export function shareUrl(canvasId: string) {
    return `${window.location.origin}/canvas/share/${canvasId}`
}

export default function SocialShare({ canvasId }: { canvasId: string }) {
    const [canNativeShare, setCanNativeShare] = useState(false)

    useEffect(() => {
        setCanNativeShare(typeof navigator.share === 'function')
    }, [])

    const handleShare = (platform: 'linkedin' | 'twitter' | 'facebook') => {
        const encodedUrl = encodeURIComponent(shareUrl(canvasId))
        const encodedText = encodeURIComponent(
            'Check out my CV, made with GApe!'
        )
        const targets = {
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
            twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        }
        window.open(targets[platform], '_blank', 'noopener,noreferrer')
    }

    const nativeShare = () => {
        navigator
            .share({ title: document.title, url: shareUrl(canvasId) })
            .catch((err: DOMException) => {
                if (err.name !== 'AbortError') {
                    toast.error('Could not open the share sheet.')
                }
            })
    }

    const copyToClipboard = () => {
        navigator.clipboard
            .writeText(shareUrl(canvasId))
            .then(() => toast.success('Link copied to your clipboard.'))
            .catch(() => toast.error('Could not copy the link. Try again.'))
    }

    return (
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
                <IconButton label='Share' variant='secondary'>
                    <Share2 className='h-4 w-4' />
                </IconButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
                {canNativeShare && (
                    <>
                        <DropdownMenuItem onClick={nativeShare}>
                            <Share />
                            Share via…
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                    </>
                )}
                <DropdownMenuItem onClick={() => handleShare('linkedin')}>
                    <Linkedin />
                    LinkedIn
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleShare('twitter')}>
                    <Twitter />X (Twitter)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleShare('facebook')}>
                    <Facebook />
                    Facebook
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={copyToClipboard}>
                    <Link />
                    Copy link
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
