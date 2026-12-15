/** @format */

'use client'

import Link from 'next/link'
import { IconButton } from '@/components/ui/icon-button'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Pencil, Share2, Trash2 } from 'lucide-react'

interface Canvas {
    id: string
    name: string
    userId: string
    create_at: string
}

export function CanvasList({
    canvases,
    deleteCanvas,
}: {
    canvases: Canvas[]
    deleteCanvas: (id: string) => void
}) {
    const handleDelete = (id: string) => {
        deleteCanvas(id)
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead>Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {canvases.map((canvas) => (
                    <TableRow key={canvas.id}>
                        <TableCell>{canvas.name}</TableCell>
                        <TableCell>
                            {new Date(canvas.create_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                            <div className='flex space-x-2'>
                                <IconButton
                                    asChild
                                    label={`Edit ${canvas.name}`}
                                    variant='outline'
                                >
                                    <Link href={`/canvas/edit/${canvas.id}`}>
                                        <Pencil className='h-4 w-4' />
                                    </Link>
                                </IconButton>
                                <IconButton
                                    asChild
                                    label={`Open shared page of ${canvas.name}`}
                                    variant='outline'
                                >
                                    <Link href={`/canvas/share/${canvas.id}`}>
                                        <Share2 className='h-4 w-4' />
                                    </Link>
                                </IconButton>
                                <IconButton
                                    label={`Delete ${canvas.name}`}
                                    variant='destructive'
                                    className='bg-red-600 hover:bg-red-700'
                                    onClick={() => handleDelete(canvas.id)}
                                >
                                    <Trash2 className='h-4 w-4' />
                                </IconButton>
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
