/** @format */
'use client'

import { useEffect, useRef, useState } from 'react'
import { ImageIcon, ImageOff, Loader2, Upload } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { createClient } from '@/utils/supabase/client'

/** Public bucket that block images are uploaded to. */
export const BLOCK_IMAGE_BUCKET = 'GApe_public'
/** Uploads go to `<folder>/<user id>/<random id>.<ext>`. */
export const BLOCK_IMAGE_FOLDER = 'block_user_assets'
const MAX_IMAGE_BYTES = 5 * 1024 * 1024

function fileExtension(file: File) {
    const fromName = /\.([a-z0-9]+)$/i.exec(file.name)?.[1]
    const fromType = file.type.split('/')[1]?.replace(/\W.*$/, '')
    return (fromName ?? fromType ?? 'img').toLowerCase()
}

async function uploadBlockImage(file: File) {
    const supabase = createClient()
    const {
        data: { session },
    } = await supabase.auth.getSession()
    if (!session) {
        throw new Error('Your session has expired. Sign in again to upload.')
    }
    const path = `${BLOCK_IMAGE_FOLDER}/${session.user.id}/${crypto.randomUUID()}.${fileExtension(file)}`
    const { error } = await supabase.storage
        .from(BLOCK_IMAGE_BUCKET)
        .upload(path, file, { contentType: file.type, upsert: false })
    if (error) {
        console.error('Image upload failed:', error)
        throw new Error(
            'Couldn’t upload the image. Try again, or paste an image URL instead.'
        )
    }
    return supabase.storage.from(BLOCK_IMAGE_BUCKET).getPublicUrl(path).data
        .publicUrl
}

/**
 * Image upload with a preview. The URL box below it is what gets submitted
 * under `name`, so pasting a URL works even when uploading doesn't.
 */
export function ImageField({
    id,
    name,
    defaultValue,
    placeholder,
    required,
    className,
}: {
    id: string
    name: string
    defaultValue?: string
    placeholder?: string
    required?: boolean
    className?: string
}) {
    const [url, setUrl] = useState(
        typeof defaultValue === 'string' ? defaultValue : ''
    )
    const [localPreview, setLocalPreview] = useState<string | null>(null)
    const [failedSrc, setFailedSrc] = useState<string | null>(null)
    const [uploading, setUploading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const fileRef = useRef<HTMLInputElement>(null)
    const imageRef = useRef<HTMLImageElement>(null)

    useEffect(() => {
        if (!localPreview) return
        return () => URL.revokeObjectURL(localPreview)
    }, [localPreview])

    const previewSrc = localPreview ?? url.trim()
    const broken = !!previewSrc && failedSrc === previewSrc

    // onError doesn't fire for images that failed before hydration.
    useEffect(() => {
        const image = imageRef.current
        if (image?.complete && image.naturalWidth === 0) {
            setFailedSrc(image.getAttribute('src'))
        }
    }, [previewSrc])
    const errorId = `${id}-error`

    const onFile = async (file: File | undefined) => {
        if (!file) return
        setError(null)
        if (!file.type.startsWith('image/')) {
            setError('Choose an image file, such as a PNG or JPEG.')
            return
        }
        if (file.size > MAX_IMAGE_BYTES) {
            setError('Choose an image smaller than 5 MB.')
            return
        }
        setLocalPreview(URL.createObjectURL(file))
        setUploading(true)
        try {
            setUrl(await uploadBlockImage(file))
        } catch (e) {
            setError(
                e instanceof Error ? e.message : 'Couldn’t upload the image.'
            )
        } finally {
            setLocalPreview(null)
            setUploading(false)
        }
    }

    return (
        <div className={cn('grid gap-2', className)}>
            <div className='flex items-center gap-2'>
                <div className='relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-md border border-input bg-muted text-muted-foreground'>
                    {previewSrc && !broken ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            ref={imageRef}
                            src={previewSrc}
                            alt='Preview'
                            className='size-full object-cover'
                            onError={() => setFailedSrc(previewSrc)}
                        />
                    ) : broken ? (
                        <ImageOff className='size-6' aria-hidden />
                    ) : (
                        <ImageIcon className='size-6' aria-hidden />
                    )}
                    {uploading ? (
                        <div className='absolute inset-0 flex items-center justify-center bg-background/60'>
                            <Loader2
                                className='size-5 animate-spin'
                                aria-hidden
                            />
                        </div>
                    ) : null}
                </div>
                <Button
                    type='button'
                    variant='outline'
                    size='sm'
                    className='h-9'
                    disabled={uploading}
                    onClick={() => fileRef.current?.click()}
                >
                    <Upload className='mr-2 size-4' aria-hidden />
                    {uploading ? 'Uploading…' : 'Upload image'}
                </Button>
                <input
                    ref={fileRef}
                    type='file'
                    accept='image/*'
                    hidden
                    onChange={(e) => {
                        onFile(e.target.files?.[0])
                        e.target.value = ''
                    }}
                />
            </div>
            <Input
                id={id}
                name={name}
                type='url'
                className='bg-paper'
                placeholder={placeholder ?? 'Or paste an image URL'}
                required={required}
                value={url}
                aria-describedby={error || broken ? errorId : undefined}
                onChange={(e) => {
                    setUrl(e.target.value)
                    setError(null)
                }}
            />
            {error || broken ? (
                <p
                    id={errorId}
                    role={error ? 'alert' : undefined}
                    className='text-xs text-destructive'
                >
                    {error ?? 'Couldn’t load an image from this URL.'}
                </p>
            ) : null}
        </div>
    )
}
