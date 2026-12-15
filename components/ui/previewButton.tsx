/** @format */

'use client'

import { Eye } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { shareUrl } from '@/components/ui/sharing'

export const PreviewButton = ({ canvasId }: { canvasId: string }) => {
    return (
        <IconButton
            label='Preview shared page'
            variant='secondary'
            onClick={() => window.open(shareUrl(canvasId), '_blank')}
        >
            <Eye className='h-4 w-4' />
        </IconButton>
    )
}
