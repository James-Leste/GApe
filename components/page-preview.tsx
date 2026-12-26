/** @format */
'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import {
    DragDropContext,
    Draggable,
    Droppable,
    type DraggableLocation,
    type DropResult,
} from '@hello-pangea/dnd'

import {
    animateBlockChanges,
    finishBlockAnimations,
    getMovedBlocks,
} from '@/app/canvas/scripts/animate-blocks'
import { reorderQuoteMap } from '@/app/canvas/scripts/reorder'
import type { ItemMap } from '@/app/canvas/scripts/types'
import { cn } from '@/lib/utils'

const MOVE_DURATION = 2200
const MOVE_INTERVAL = 3800
// Leave the visitor's own arrangement alone for a while before moving on.
const RESUME_DELAY = 5000

const TALL_BLOCKS = new Set(['profile', 'experience', 'projects'])
// Block heights (h-28, h-16) plus the margin below each block (mb-2).
const blockSpace = (id: string) => (TALL_BLOCKS.has(id) ? 120 : 72)
// Fits two tall blocks and a short one. Must match the column's h-[312px].
const COLUMN_SPACE = 312

const createBlock = (id: string) => ({
    id,
    component: (
        <PreviewBlock tall={TALL_BLOCKS.has(id)} avatar={id === 'profile'} />
    ),
})

const initialColumns: ItemMap = {
    left: ['profile', 'skills', 'experience'].map(createBlock),
    right: ['education', 'projects', 'languages'].map(createBlock),
}

const fits = (columns: ItemMap) =>
    Object.values(columns).every(
        (blocks) =>
            blocks.reduce((space, { id }) => space + blockSpace(id), 0) <=
            COLUMN_SPACE
    )

function moveBlock(
    columns: ItemMap,
    source: DraggableLocation,
    destination: DraggableLocation
) {
    return reorderQuoteMap({ itemMap: columns, source, destination }).itemMap
}

/** Sends one block back the other way if `movedId` made its new column too full. */
function makeRoom(
    columns: ItemMap,
    movedId: string,
    source: DraggableLocation,
    destination: DraggableLocation
): ItemMap {
    if (fits(columns)) return columns
    const blocks = columns[destination.droppableId]
    for (let index = blocks.length - 1; index >= 0; index--) {
        if (blocks[index].id === movedId) continue
        const next = moveBlock(
            columns,
            { droppableId: destination.droppableId, index },
            source
        )
        if (fits(next)) return next
    }
    return columns
}

const pickRandom = <T,>(options: T[]) =>
    options[Math.floor(Math.random() * options.length)]

function getRandomMove(columns: ItemMap, lastMovedId: string | null) {
    const source = pickRandom(
        Object.keys(columns).flatMap((droppableId) =>
            columns[droppableId]
                .map(({ id }, index) => ({ id, droppableId, index }))
                .filter(({ id }) => id !== lastMovedId)
        )
    )
    const destination = pickRandom(
        Object.keys(columns).flatMap((droppableId) =>
            columns[droppableId]
                .map((_, index) => ({ droppableId, index }))
                .filter(
                    ({ index }) =>
                        droppableId !== source.droppableId ||
                        index !== source.index
                )
        )
    )
    const moved = moveBlock(columns, source, destination)
    return {
        id: source.id,
        columns: makeRoom(moved, source.id, source, destination),
    }
}

function isOnScreen(element: HTMLElement) {
    // All zeros when hidden by CSS, which also counts as off screen.
    const { top, bottom } = element.getBoundingClientRect()
    return !document.hidden && bottom > 0 && top < window.innerHeight
}

/**
 * A small page whose blocks drift around slowly and can be dragged. It is only
 * an illustration, so it is hidden from screen readers and the tab order.
 */
export function PagePreview({ className }: { className?: string }) {
    const [columns, setColumns] = useState(initialColumns)
    const columnsRef = useRef(columns)
    const sheetRef = useRef<HTMLDivElement>(null)
    const hoveredRef = useRef(false)
    const draggingRef = useRef(false)
    const resumeAtRef = useRef(0)

    const showColumns = useCallback((next: ItemMap) => {
        columnsRef.current = next
        setColumns(next)
    }, [])

    const glideTo = useCallback(
        (next: ItemMap) => {
            if (!sheetRef.current || next === columnsRef.current) return
            animateBlockChanges(
                sheetRef.current,
                getMovedBlocks(columnsRef.current, next),
                () => flushSync(() => showColumns(next)),
                MOVE_DURATION
            )
        },
        [showColumns]
    )

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        )
        let lastMovedId: string | null = null
        const timer = setInterval(() => {
            if (
                reducedMotion.matches ||
                hoveredRef.current ||
                draggingRef.current ||
                Date.now() < resumeAtRef.current ||
                !sheetRef.current ||
                !isOnScreen(sheetRef.current)
            ) {
                return
            }
            const move = getRandomMove(columnsRef.current, lastMovedId)
            lastMovedId = move.id
            glideTo(move.columns)
        }, MOVE_INTERVAL)
        return () => clearInterval(timer)
    }, [glideTo])

    const handlePointerEnter = () => {
        hoveredRef.current = true
        // Settle quickly, so there is no moving target to grab.
        sheetRef.current
            ?.getAnimations({ subtree: true })
            .forEach((animation) => animation.updatePlaybackRate(4))
    }

    const handlePointerLeave = () => {
        hoveredRef.current = false
        resumeAtRef.current = Date.now() + RESUME_DELAY
    }

    const handleDragEnd = ({
        draggableId,
        source,
        destination,
    }: DropResult) => {
        draggingRef.current = false
        resumeAtRef.current = Date.now() + RESUME_DELAY
        if (!destination) return
        const dropped = moveBlock(columnsRef.current, source, destination)
        showColumns(dropped)
        // Wait until the drop is on screen, then glide from there.
        requestAnimationFrame(() => {
            if (draggingRef.current) return
            glideTo(makeRoom(dropped, draggableId, source, destination))
        })
    }

    return (
        <div
            ref={sheetRef}
            aria-hidden
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            className={cn(
                'w-full max-w-sm select-none overflow-clip rounded-xl border border-border bg-paper p-3 pb-1 shadow-md',
                className
            )}
        >
            <DragDropContext
                onBeforeCapture={() => {
                    draggingRef.current = true
                    finishBlockAnimations(sheetRef.current)
                }}
                onDragEnd={handleDragEnd}
            >
                <div className='grid grid-cols-2 gap-2'>
                    {Object.keys(columns).map((key) => (
                        <Droppable key={key} droppableId={key}>
                            {(provided, snapshot) => (
                                <div
                                    {...provided.droppableProps}
                                    ref={provided.innerRef}
                                    className={cn(
                                        'flex h-[312px] flex-col rounded-md transition-colors',
                                        snapshot.isDraggingOver &&
                                            'bg-primary/10'
                                    )}
                                >
                                    {columns[key].map((block, index) => (
                                        <Draggable
                                            key={block.id}
                                            draggableId={block.id}
                                            index={index}
                                        >
                                            {(provided, snapshot) => (
                                                <div
                                                    {...provided.draggableProps}
                                                    {...provided.dragHandleProps}
                                                    tabIndex={undefined}
                                                    ref={provided.innerRef}
                                                    className={cn(
                                                        'relative mb-2 shrink-0 rounded-md bg-paper ring-primary/50 hover:ring-2',
                                                        snapshot.isDragging &&
                                                            'shadow-lg ring-2'
                                                    )}
                                                >
                                                    {block.component}
                                                </div>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    ))}
                </div>
            </DragDropContext>
        </div>
    )
}

function PreviewBlock({ tall, avatar }: { tall: boolean; avatar: boolean }) {
    return (
        <div
            className={cn(
                'flex flex-col gap-1.5 rounded-md border border-border p-2',
                tall ? 'h-28' : 'h-16'
            )}
        >
            <div className='flex items-center gap-1.5'>
                <div
                    className={cn(
                        'rounded-sm',
                        avatar ? 'h-7 w-6 bg-accent' : 'h-3 w-3 bg-primary/30'
                    )}
                />
                <div className='h-2 w-1/2 rounded-full bg-foreground/70' />
            </div>
            <div className='h-1.5 w-full rounded-full bg-secondary' />
            <div className='h-1.5 w-5/6 rounded-full bg-secondary' />
            {tall && (
                <>
                    <div className='h-1.5 w-full rounded-full bg-secondary' />
                    <div className='h-1.5 w-2/3 rounded-full bg-secondary' />
                </>
            )}
        </div>
    )
}
