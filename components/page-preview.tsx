/** @format */
'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import {
    DragDropContext,
    Draggable,
    Droppable,
    type DraggableLocation,
    type DropResult,
} from '@hello-pangea/dnd'
import {
    BookOpen,
    Briefcase,
    FolderKanban,
    GraduationCap,
    GripVertical,
    Mail,
    MapPin,
    Wrench,
    type LucideIcon,
} from 'lucide-react'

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

// A made-up person, using the block types the editor offers.
const blockContent: Record<string, ReactNode> = {
    profile: (
        <>
            <div className='flex items-center gap-1.5'>
                <div className='flex h-8 w-7 shrink-0 items-center justify-center rounded-sm bg-primary/15 text-[11px] font-semibold text-primary'>
                    AM
                </div>
                <BlockTitle title='Alex Morgan' subtitle='Product Designer' />
            </div>
            <BlockText>
                I turn complex tools into products people enjoy.
            </BlockText>
            <div className='mt-auto border-t border-border pt-1'>
                <Contact icon={Mail}>alex@example.com</Contact>
                <Contact icon={MapPin}>Helsinki, Finland</Contact>
            </div>
        </>
    ),
    skills: (
        <>
            <BlockTitle icon={Wrench} title='Skills' />
            <div className='flex gap-1 overflow-hidden'>
                {['Figma', 'React', 'Research'].map((skill) => (
                    <span
                        key={skill}
                        className='rounded-sm border border-primary/30 bg-primary/5 px-1 font-medium text-primary'
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </>
    ),
    experience: (
        <>
            <BlockTitle
                icon={Briefcase}
                title='Senior Designer'
                subtitle='Northwind | 2022 – now'
            />
            <BlockText>
                Led the redesign of the booking app and raised completed orders
                by 24%. Built a design system now used by six teams.
            </BlockText>
        </>
    ),
    education: (
        <>
            {' '}
            <BlockTitle
                icon={GraduationCap}
                title='MA, Design'
                subtitle='Lakeside University | 2019'
            />
            <BlockText>Thesis on readability.</BlockText>
        </>
    ),
    projects: (
        <>
            <BlockTitle
                icon={FolderKanban}
                title='Trail Map'
                subtitle='Side project | 2024'
            />
            <BlockText>
                An offline hiking map with saved routes, used by 3,000 walkers.
                Designed and built from scratch with open map data.
            </BlockText>
        </>
    ),
    publication: (
        <>
            {' '}
            <BlockTitle
                icon={BookOpen}
                title='Calm by Design'
                subtitle='Design Journal | 2023'
            />
            <BlockText>Why less is clearer.</BlockText>
        </>
    ),
}

const createBlock = (id: string) => ({
    id,
    component: (
        <PreviewBlock tall={TALL_BLOCKS.has(id)}>
            {blockContent[id]}
        </PreviewBlock>
    ),
})

const initialColumns: ItemMap = {
    left: ['profile', 'skills', 'experience'].map(createBlock),
    right: ['education', 'projects', 'publication'].map(createBlock),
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
                                                        'group relative mb-2 shrink-0 rounded-md bg-paper ring-primary/50 hover:ring-2',
                                                        snapshot.isDragging &&
                                                            'shadow-lg ring-2'
                                                    )}
                                                >
                                                    {block.component}
                                                    <GripVertical
                                                        className={cn(
                                                            'absolute right-0.5 top-1.5 size-3.5 text-muted-foreground transition-colors group-hover:text-primary',
                                                            snapshot.isDragging &&
                                                                'text-primary'
                                                        )}
                                                    />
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

function PreviewBlock({
    tall,
    children,
}: {
    tall: boolean
    children: ReactNode
}) {
    return (
        <div
            className={cn(
                'flex flex-col gap-1 overflow-hidden rounded-md border border-border p-2 text-[9px] leading-3 text-foreground',
                tall ? 'h-28' : 'h-16'
            )}
        >
            {children}
        </div>
    )
}

function BlockTitle({
    icon: Icon,
    title,
    subtitle,
}: {
    icon?: LucideIcon
    title: string
    subtitle?: string
}) {
    return (
        <div className='min-w-0'>
            {/* Leaves space for the grip in the corner. */}
            <div className='flex items-center gap-1 pr-2.5'>
                {Icon && <Icon className='size-3 shrink-0 text-primary' />}
                <span className='truncate text-[11px] font-semibold leading-4'>
                    {title}
                </span>
            </div>
            {subtitle && <div className='truncate'>{subtitle}</div>}
        </div>
    )
}

function BlockText({ children }: { children: ReactNode }) {
    return <p className='text-muted-foreground'>{children}</p>
}

function Contact({
    icon: Icon,
    children,
}: {
    icon: LucideIcon
    children: ReactNode
}) {
    return (
        <div className='flex items-center gap-1'>
            <Icon className='size-2.5 shrink-0' />
            <span className='truncate'>{children}</span>
        </div>
    )
}
