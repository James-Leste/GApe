/** @format */
'use client'
import styled from '@emotion/styled'
import React, { ReactNode, useEffect, useRef, useState } from 'react'
import { useMemo } from 'react'
import { flushSync } from 'react-dom'
import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd'
import type { DropResult } from '@hello-pangea/dnd'
import type { ItemMap, ItemType } from './scripts/types'
import { reorderQuoteMap } from './scripts/reorder'
import {
    animateBlockChanges,
    finishBlockAnimations,
    getMovedBlocks,
} from './scripts/animate-blocks'
import { useCanvasSync } from './use-canvas-sync'
import { Button } from '@/components/ui/button'
import { createClient } from '@/utils/supabase/client'
import { User } from '@supabase/supabase-js'
import { toast } from 'sonner'
import { Label } from '@/components/ui/label'
import {
    addBlock,
    deleteBlock,
    getBlock,
    getBlockMap,
    getBlocksByIds,
    getTemplates,
    updateBlock,
    updateBlockColumn,
} from './actions'
import {
    blockColumn,
    BlockMap,
    Block,
    ProfileCardProps,
    ProjectCardProps,
    PublicationCardProps,
    ExperienceCardProps,
    EducationCardProps,
} from '@/types/dbtypes'
import {
    CircleAlert,
    GripVertical,
    MousePointerClick,
    RotateCw,
    TriangleAlert,
} from 'lucide-react'

import {
    EduBlock_L,
    EduBlock_M,
} from '@/components/blocks/v2/profile/EducationCard'
import {
    WorkBlock_L,
    WorkBlock_M,
} from '@/components/blocks/v2/profile/ExperienceCard'
import {
    ProjectBlock_L,
    ProjectBlock_M,
} from '@/components/blocks/v2/profile/ProjectCard'
import {
    PublicationBlock_L,
    PublicationBlock_M,
} from '@/components/blocks/v2/profile/PublicationCard'

//import { EduBlock_L, EduBlock_M } from '@/components/blocks/edu-block'
import {
    InfoBlock_L,
    InfoBlock_M,
} from '@/components/blocks/v2/profile/info-block'
import {
    BlockField,
    getBlockFields,
} from '@/components/blocks/v2/profile/fields'
import { FieldInput } from '@/components/blocks/v2/profile/field-input'
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet'
import { TagInput } from 'rsuite'

import 'rsuite/TagInput/styles/index.css'

const StyledItem = styled.div`
    position: relative;
    user-select: none;
    width: fit-content;
    height: fit-content;
    flex-shrink: 0;
    overflow-y: auto;
    overflow-x: hidden;
`

function Item({ item, index }: { item: ItemType; index: number }) {
    return (
        <Draggable draggableId={item.id} index={index}>
            {(provided, snapshot) => (
                <StyledItem
                    {...provided.draggableProps}
                    ref={provided.innerRef}
                    className='group/item'
                >
                    {item.component}
                    {/* Must not be a <button>: @hello-pangea/dnd ignores drags that start on interactive elements. */}
                    <div
                        {...provided.dragHandleProps}
                        aria-label='Drag to move block'
                        title='Drag to move block'
                        className={`absolute right-1 top-1 z-10 flex h-6 w-6 items-center justify-center rounded-md border border-border bg-paper/90 text-muted-foreground shadow-sm transition-opacity hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group-hover/item:opacity-100 [@media(hover:none)]:opacity-100 print:hidden ${
                            snapshot.isDragging
                                ? 'cursor-grabbing opacity-100'
                                : 'cursor-grab opacity-0 active:cursor-grabbing'
                        }`}
                    >
                        <GripVertical className='h-4 w-4' aria-hidden />
                    </div>
                </StyledItem>
            )}
        </Draggable>
    )
}

interface StyledListProps {
    isDraggingOver: boolean
}

const StyledList = styled.div<StyledListProps>`
    display: flex;
    flex-direction: column;
    aligh-items: center;
    align-content: center;
    gap: 0.5rem;
    border-radius: 0.375rem;
    background-color: ${(props) =>
        props.isDraggingOver ? 'hsl(var(--primary) / 0.08)' : 'inherit'};
    height: 100%;
    width: 100%;
`

function List({ listId, items }: { listId: string; items: ItemType[] }) {
    return (
        <div className='flex w-canvas-block shrink-0 flex-col'>
            <Droppable droppableId={listId} direction='vertical'>
                {(provided, snapshot) => (
                    <StyledList
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        isDraggingOver={snapshot.isDraggingOver}
                    >
                        {items.map((item: ItemType, index: number) => (
                            <Item key={item.id} item={item} index={index} />
                        ))}
                        {provided.placeholder}
                    </StyledList>
                )}
            </Droppable>
        </div>
    )
}

const supabase = createClient()

export default function App({ canvas_id }: { canvas_id: string }) {
    const [user, setUser] = useState<User | null>(null)
    const [error, setError] = useState<Error | null>(null)
    const [userAttempt, setUserAttempt] = useState<number>(0)
    const [canvasStatus, setCanvasStatus] = useState<LoadStatus>('loading')
    const [templateStatus, setTemplateStatus] = useState<LoadStatus>('loading')
    const [pageOverflow, setPageOverflow] = useState<boolean>(false)
    const sheetRef = useRef<HTMLDivElement>(null)
    const [blocks, setBlocks] = useState<BlockMap>(new Map())
    const [templates, setTemplates] = useState<ItemType[]>([])
    const [columns, setColumns] = useState<ItemMap>({})
    const ordered = useMemo(() => Object.keys(columns), [columns])
    const [isEditsheetOpen, setIsEditsheetOpen] = useState<boolean>(false)
    const [selectedFields, setSelectedFields] = useState<BlockField[]>([])
    const [selectedContent, setSelectedContent] = useState<Record<string, any>>(
        {}
    )
    const [tags, setTags] = useState<string[]>([])
    const [blockId, setBlockId] = useState<string>('')
    const [columnNumber, setColumnNumber] = useState<number>(-1)
    useEffect(() => {
        const getUser = () => {
            supabase.auth.getUser().then(({ data, error }) => {
                if (error || !data.user) {
                    setError(error ?? new Error('Not signed in'))
                    setTemplateStatus('error')
                } else {
                    setUser(data.user)
                }
            })
        }
        getUser()
    }, [userAttempt])

    useEffect(() => {
        if (user) {
            loadTemplates()
        }
    }, [user])

    useEffect(() => {
        showBlock(canvas_id)
        loadCanvas()
    }, [])

    useEffect(() => {
        const sheet = sheetRef.current
        if (!sheet) return
        const observer = new ResizeObserver(() => {
            // Same A4 ratio as --canvas-page-height. Don't measure the page-end
            // marker: its border thickness changes with the display scale.
            const { width, height } = sheet.getBoundingClientRect()
            setPageOverflow(height > (width * 297) / 210 + 0.5)
        })
        observer.observe(sheet, { box: 'border-box' })
        return () => observer.disconnect()
    }, [])

    const retryUser = () => {
        setError(null)
        setTemplateStatus('loading')
        setUserAttempt((attempt) => attempt + 1)
    }

    const loadCanvas = () => {
        setCanvasStatus('loading')
        initMap(canvas_id).catch(() => setCanvasStatus('error'))
    }

    const retryCanvas = () => {
        if (!user) retryUser()
        loadCanvas()
    }

    //load block from database to local state
    const initMap = async (canvas_id: string) => {
        const columns = await fetchColumns(canvas_id)
        if (!columns) {
            setCanvasStatus('error')
            return
        }
        setColumns(columns)
        setCanvasStatus('ready')
    }

    // Undefined if anything failed to load, so a block never silently goes missing.
    const fetchColumns = async (
        canvas_id: string
    ): Promise<ItemMap | undefined> => {
        const data = await getBlockMap(canvas_id)
        const savedBlocks = data?.length
            ? await getBlocksByIds(data.flatMap((column) => column.blocks))
            : undefined
        if (data?.length && savedBlocks) {
            const blocksById = new Map<string, Block>(
                savedBlocks.map((block) => [block.id, block])
            )
            // list1: first column
            // list2: second column
            const lists: blockColumn[] = data
            const column1: blockColumn = lists.filter(
                (list) => list.column === 0
            )[0]
            const column2: blockColumn = lists.filter(
                (list) => list.column === 1
            )[0]
            const columns: ItemMap = {
                [column1.id]: [],
                [column2.id]: [],
            }

            const createItems = (blockIds: string[], columnId: string) => {
                columns[columnId] = blockIds
                    .map((block_id) => {
                        const block = blocksById.get(block_id)
                        if (block) {
                            switch (block.template_name) {
                                case 'Info': {
                                    const content: ProfileCardProps =
                                        block.content as ProfileCardProps
                                    if (block.isBig) {
                                        return {
                                            id: block.id,
                                            component: (
                                                <InfoBlock_L
                                                    onClick={() => {
                                                        setSelectedFields(
                                                            getBlockFields(
                                                                block.template_name,
                                                                content
                                                            )
                                                        )
                                                        setSelectedContent(
                                                            content
                                                        )
                                                        setIsEditsheetOpen(true)
                                                        setTags(content.tags)
                                                        setBlockId(block.id)
                                                        setColumnNumber(
                                                            block.column
                                                        )
                                                    }}
                                                    blockData={content}
                                                ></InfoBlock_L>
                                            ),
                                        }
                                    } else {
                                        return {
                                            id: block.id,
                                            component: (
                                                <InfoBlock_M
                                                    onClick={() => {
                                                        setSelectedFields(
                                                            getBlockFields(
                                                                block.template_name,
                                                                content
                                                            )
                                                        )
                                                        setSelectedContent(
                                                            content
                                                        )
                                                        setIsEditsheetOpen(true)
                                                        setTags(content.tags)
                                                        setBlockId(block.id)
                                                    }}
                                                    blockData={content}
                                                ></InfoBlock_M>
                                            ),
                                        }
                                    }
                                }
                                case 'Education': {
                                    const content: EducationCardProps =
                                        block.content as EducationCardProps
                                    if (block.isBig) {
                                        return {
                                            id: block.id,
                                            component: (
                                                <EduBlock_L
                                                    onClick={() => {
                                                        setSelectedFields(
                                                            getBlockFields(
                                                                block.template_name,
                                                                content
                                                            )
                                                        )
                                                        setSelectedContent(
                                                            content
                                                        )
                                                        setIsEditsheetOpen(true)
                                                        setBlockId(block.id)
                                                        setColumnNumber(
                                                            block.column
                                                        )
                                                    }}
                                                    blockData={content}
                                                ></EduBlock_L>
                                            ),
                                        }
                                    } else {
                                        return {
                                            id: block.id,
                                            component: (
                                                <EduBlock_M
                                                    onClick={() => {
                                                        setSelectedFields(
                                                            getBlockFields(
                                                                block.template_name,
                                                                content
                                                            )
                                                        )
                                                        setSelectedContent(
                                                            content
                                                        )
                                                        setIsEditsheetOpen(true)
                                                        setBlockId(block.id)
                                                        setColumnNumber(
                                                            block.column
                                                        )
                                                    }}
                                                    blockData={content}
                                                ></EduBlock_M>
                                            ),
                                        }
                                    }
                                }
                                case 'Work': {
                                    const content: ExperienceCardProps =
                                        block.content as ExperienceCardProps
                                    if (block.isBig) {
                                        return {
                                            id: block.id,
                                            component: (
                                                <WorkBlock_L
                                                    onClick={() => {
                                                        setSelectedFields(
                                                            getBlockFields(
                                                                block.template_name,
                                                                content
                                                            )
                                                        )
                                                        setSelectedContent(
                                                            content
                                                        )
                                                        setIsEditsheetOpen(true)
                                                        setBlockId(block.id)
                                                        setColumnNumber(
                                                            block.column
                                                        )
                                                    }}
                                                    blockData={content}
                                                ></WorkBlock_L>
                                            ),
                                        }
                                    } else {
                                        return {
                                            id: block.id,
                                            component: (
                                                <WorkBlock_M
                                                    onClick={() => {
                                                        setSelectedFields(
                                                            getBlockFields(
                                                                block.template_name,
                                                                content
                                                            )
                                                        )
                                                        setSelectedContent(
                                                            content
                                                        )
                                                        setIsEditsheetOpen(true)
                                                        setBlockId(block.id)
                                                        setColumnNumber(
                                                            block.column
                                                        )
                                                    }}
                                                    blockData={content}
                                                ></WorkBlock_M>
                                            ),
                                        }
                                    }
                                }
                                case 'Project': {
                                    const content: ProjectCardProps =
                                        block.content as ProjectCardProps
                                    if (block.isBig) {
                                        return {
                                            id: block.id,
                                            component: (
                                                <ProjectBlock_L
                                                    onClick={() => {
                                                        setSelectedFields(
                                                            getBlockFields(
                                                                block.template_name,
                                                                content
                                                            )
                                                        )
                                                        setSelectedContent(
                                                            content
                                                        )
                                                        setIsEditsheetOpen(true)
                                                        setBlockId(block.id)
                                                        setColumnNumber(
                                                            block.column
                                                        )
                                                    }}
                                                    blockData={content}
                                                ></ProjectBlock_L>
                                            ),
                                        }
                                    } else {
                                        return {
                                            id: block.id,
                                            component: (
                                                <ProjectBlock_M
                                                    onClick={() => {
                                                        setSelectedFields(
                                                            getBlockFields(
                                                                block.template_name,
                                                                content
                                                            )
                                                        )
                                                        setSelectedContent(
                                                            content
                                                        )
                                                        setIsEditsheetOpen(true)
                                                        setBlockId(block.id)
                                                        setColumnNumber(
                                                            block.column
                                                        )
                                                    }}
                                                    blockData={content}
                                                ></ProjectBlock_M>
                                            ),
                                        }
                                    }
                                }
                                case 'Publication': {
                                    const content: PublicationCardProps =
                                        block.content as PublicationCardProps
                                    if (block.isBig) {
                                        return {
                                            id: block.id,
                                            component: (
                                                <PublicationBlock_L
                                                    onClick={() => {
                                                        setSelectedFields(
                                                            getBlockFields(
                                                                block.template_name,
                                                                content
                                                            )
                                                        )
                                                        setSelectedContent(
                                                            content
                                                        )
                                                        setIsEditsheetOpen(true)
                                                        setBlockId(block.id)
                                                        setColumnNumber(
                                                            block.column
                                                        )
                                                    }}
                                                    blockData={content}
                                                ></PublicationBlock_L>
                                            ),
                                        }
                                    } else {
                                        return {
                                            id: block.id,
                                            component: (
                                                <PublicationBlock_M
                                                    onClick={() => {
                                                        setSelectedFields(
                                                            getBlockFields(
                                                                block.template_name,
                                                                content
                                                            )
                                                        )
                                                        setSelectedContent(
                                                            content
                                                        )
                                                        setIsEditsheetOpen(true)
                                                        setBlockId(block.id)
                                                        setColumnNumber(
                                                            block.column
                                                        )
                                                    }}
                                                    blockData={content}
                                                ></PublicationBlock_M>
                                            ),
                                        }
                                    }
                                }
                            }
                        }
                        return null
                    })
                    .filter((block) => block !== null)
            }

            createItems(column1.blocks, column1.id)
            createItems(column2.blocks, column2.id)
            return columns
        }
    }

    const { startLocalChange, endLocalChange } = useCanvasSync(
        canvas_id,
        async () => {
            const latest = await fetchColumns(canvas_id)
            const sheet = sheetRef.current
            if (!latest || !sheet) return
            return () =>
                animateBlockChanges(
                    sheet,
                    getMovedBlocks(columnsRef.current, latest),
                    () =>
                        flushSync(() => {
                            setColumns(latest)
                            setCanvasStatus('ready')
                        })
                )
        }
    )

    // todo add on click functions to each block
    const showTemplates = async () => {
        const dbtemplates = await getTemplates()
        if (!dbtemplates) {
            setTemplateStatus('error')
            return
        }
        //console.log(dbtemplates)
        if (dbtemplates && user) {
            //setTemplates(templates)
            const initTemplates: ItemType[] = []

            dbtemplates?.map((template) => {
                if (template.name === 'Info') {
                    console.log('Adding 2 info blocks')
                    initTemplates.push({
                        id: template.id + '-L',
                        component: (
                            <InfoBlock_L
                                onClick={async () => {
                                    await addBlockState(
                                        canvas_id,
                                        user.id,
                                        template.id,
                                        template.content,
                                        template.name,
                                        true
                                    )
                                }}
                                blockData={template.content}
                            ></InfoBlock_L>
                        ),
                    })
                    initTemplates.push({
                        id: template.id + '-M',
                        component: (
                            <InfoBlock_M
                                onClick={async () => {
                                    await addBlockState(
                                        canvas_id,
                                        user.id,
                                        template.id,
                                        template.content,
                                        template.name,
                                        false
                                    )
                                }}
                                blockData={template.content}
                            ></InfoBlock_M>
                        ),
                    })
                } else if (template.name === 'Education') {
                    console.log('Adding 2 Project blocks')
                    initTemplates.push({
                        id: template.id + '-L',
                        component: (
                            <EduBlock_L
                                onClick={async () => {
                                    await addBlockState(
                                        canvas_id,
                                        user.id,
                                        template.id,
                                        template.content,
                                        template.name,
                                        true
                                    )
                                }}
                                blockData={template.content}
                            ></EduBlock_L>
                        ),
                    })
                    initTemplates.push({
                        id: template.id + '-M',
                        component: (
                            <EduBlock_M
                                onClick={async () => {
                                    await addBlockState(
                                        canvas_id,
                                        user.id,
                                        template.id,
                                        template.content,
                                        template.name,
                                        false
                                    )
                                }}
                                blockData={template.content}
                            ></EduBlock_M>
                        ),
                    })
                } else if (template.name === 'Work') {
                    initTemplates.push({
                        id: template.id + '-L',
                        component: (
                            <WorkBlock_L
                                onClick={async () => {
                                    await addBlockState(
                                        canvas_id,
                                        user.id,
                                        template.id,
                                        template.content,
                                        template.name,
                                        true
                                    )
                                }}
                                blockData={template.content}
                            ></WorkBlock_L>
                        ),
                    })
                    initTemplates.push({
                        id: template.id + '-M',
                        component: (
                            <WorkBlock_M
                                onClick={async () => {
                                    await addBlockState(
                                        canvas_id,
                                        user.id,
                                        template.id,
                                        template.content,
                                        template.name,
                                        false
                                    )
                                }}
                                blockData={template.content}
                            ></WorkBlock_M>
                        ),
                    })
                } else if (template.name === 'Publication') {
                    initTemplates.push({
                        id: template.id + '-L',
                        component: (
                            <PublicationBlock_L
                                onClick={async () => {
                                    await addBlockState(
                                        canvas_id,
                                        user.id,
                                        template.id,
                                        template.content,
                                        template.name,
                                        true
                                    )
                                }}
                                blockData={template.content}
                            ></PublicationBlock_L>
                        ),
                    })
                    initTemplates.push({
                        id: template.id + '-M',
                        component: (
                            <PublicationBlock_M
                                onClick={async () => {
                                    await addBlockState(
                                        canvas_id,
                                        user.id,
                                        template.id,
                                        template.content,
                                        template.name,
                                        false
                                    )
                                }}
                                blockData={template.content}
                            ></PublicationBlock_M>
                        ),
                    })
                } else if (template.name === 'Project') {
                    initTemplates.push({
                        id: template.id + '-L',
                        component: (
                            <ProjectBlock_L
                                onClick={async () => {
                                    await addBlockState(
                                        canvas_id,
                                        user.id,
                                        template.id,
                                        template.content,
                                        template.name,
                                        true
                                    )
                                }}
                                blockData={template.content}
                            ></ProjectBlock_L>
                        ),
                    })
                    initTemplates.push({
                        id: template.id + '-M',
                        component: (
                            <ProjectBlock_M
                                onClick={async () => {
                                    await addBlockState(
                                        canvas_id,
                                        user.id,
                                        template.id,
                                        template.content,
                                        template.name,
                                        false
                                    )
                                }}
                                blockData={template.content}
                            ></ProjectBlock_M>
                        ),
                    })
                }
                // } else if (template.name === 'Education') {
                //     console.log('Adding 2 Edu blocks')
                //     initTemplates.push({
                //         id: template.id + '-L',
                //         component: (
                //             <EduBlock_L
                //                 onBlockClick={() => {}}
                //                 block_data={edu_block_data}
                //             ></EduBlock_L>
                //         ),
                //     })
                //     initTemplates.push({
                //         id: template.id + '-M',
                //         component: (
                //             <EduBlock_M
                //                 onBlockClick={() => {}}
                //                 block_data={edu_block_data}
                //             ></EduBlock_M>
                //         ),
                //     })
                // }
            })
            console.log(initTemplates)
            setTemplates(initTemplates)
            setTemplateStatus('ready')
        }
    }

    const loadTemplates = () => {
        setTemplateStatus('loading')
        showTemplates().catch(() => setTemplateStatus('error'))
    }

    const retryTemplates = () => {
        if (user) {
            loadTemplates()
        } else {
            retryUser()
        }
    }

    // get the map mapping the canvas_id to the block_id
    const showBlock = async (canvas_id: string) => {
        const newBlockMap: BlockMap =
            (await getBlock(canvas_id, blocks)) ?? new Map()
        setBlocks(newBlockMap)
    }

    // const addColumn = () => {
    //     const newColumn = {
    //         ...columns,
    //         [`column-${ordered.length}`]: [],
    //     }
    //     setColumns(newColumn)
    // }

    // The template onClick handlers are created once in showTemplates, so
    // anything addBlockState reads must come from refs or the DOM, not state.
    const [isAddingBlock, setIsAddingBlock] = useState<boolean>(false)
    const addingBlockRef = useRef<boolean>(false)
    const columnsRef = useRef<ItemMap>(columns)
    columnsRef.current = columns

    // Index in `columns` key order, which is also the DB column number.
    const getShortestColumn = (columns: ItemMap) => {
        const keys = Object.keys(columns)
        if (keys.length === 0) {
            return 0
        }
        const heights = keys.map((key) => {
            const items = document
                .querySelector(`[data-rfd-droppable-id="${CSS.escape(key)}"]`)
                ?.querySelectorAll('[data-rfd-draggable-id]')
            if (!items || items.length !== columns[key].length) {
                return null
            }
            if (items.length === 0) {
                return 0
            }
            return (
                items[items.length - 1].getBoundingClientRect().bottom -
                items[0].getBoundingClientRect().top
            )
        })
        const sizes = heights.every((height) => height !== null)
            ? (heights as number[])
            : keys.map((key) => columns[key].length)
        return sizes.indexOf(Math.min(...sizes))
    }

    const revealBlock = (block_id: string) => {
        const selector = `[data-rfd-draggable-id="${CSS.escape(block_id)}"]`
        const deadline = performance.now() + 3000
        const reveal = () => {
            const element = document.querySelector<HTMLElement>(selector)
            if (!element) {
                if (performance.now() < deadline) {
                    requestAnimationFrame(reveal)
                }
                return
            }
            const reduceMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
            element.scrollIntoView({
                block: 'nearest',
                behavior: reduceMotion ? 'auto' : 'smooth',
            })
            element.animate(
                [
                    {
                        borderRadius: '0.5rem',
                        boxShadow: '0 0 0 0 hsl(var(--primary) / 0)',
                    },
                    {
                        borderRadius: '0.5rem',
                        boxShadow: '0 0 0 4px hsl(var(--primary) / 0.9)',
                    },
                    {
                        borderRadius: '0.5rem',
                        boxShadow: '0 0 0 0 hsl(var(--primary) / 0)',
                    },
                ],
                { duration: 900, iterations: 2, easing: 'ease-in-out' }
            )
        }
        requestAnimationFrame(reveal)
    }

    const addBlockState = async (
        canvas_id: string,
        user_id: string,
        template_id: string,
        content: object,
        template_name: string,
        isBig: boolean
    ) => {
        if (addingBlockRef.current) {
            return
        }
        addingBlockRef.current = true
        setIsAddingBlock(true)
        startLocalChange()
        let saved = false
        const toastId = toast.loading('Adding block…')
        try {
            const newBlockId = await addBlock(
                canvas_id,
                user_id,
                template_id,
                content,
                getShortestColumn(columnsRef.current),
                template_name,
                isBig
            )
            if (!newBlockId) {
                throw new Error('Block was not saved')
            }
            saved = true
            await initMap(canvas_id)
            toast.success('Block added', { id: toastId })
            revealBlock(newBlockId)
        } catch (error) {
            console.error('Error adding block:', error)
            toast.error('Could not add the block. Please try again.', {
                id: toastId,
            })
        } finally {
            addingBlockRef.current = false
            setIsAddingBlock(false)
            endLocalChange({ saved })
        }
    }

    async function onDragEnd(result: DropResult) {
        const { source, destination } = result

        if (!destination) {
            endLocalChange({ saved: false })
            return
        }

        // reordering in same list
        // if (source.droppableId === destination.droppableId) {
        //     const newQuotes: Quote[] = reorder(
        //         columns[source.droppableId],
        //         source.index,
        //         destination.index
        //     )
        //     setColumns({
        //         ...columns,
        //         [source.droppableId]: newQuotes,
        //     })
        //     return
        // }

        // moving between columns

        // remove item from source list
        const newColumns = reorderQuoteMap({
            itemMap: columns,
            source,
            destination,
        })

        setColumns(newColumns.itemMap)

        const idList1: string[] = newColumns.itemMap[ordered[0]].map(
            (item) => item.id
        )
        const idList2: string[] = newColumns.itemMap[ordered[1]].map(
            (item) => item.id
        )
        console.log(idList1)
        console.log(idList2)

        try {
            await Promise.all([
                updateBlockColumn(canvas_id, 0, idList1),
                updateBlockColumn(canvas_id, 1, idList2),
            ])
        } finally {
            endLocalChange({ saved: true })
        }
    }

    const deleteBlockState = async (
        canvas_id: string,
        block_id: string,
        column_number: number
    ) => {
        startLocalChange()
        try {
            await deleteBlock(canvas_id, block_id, column_number)
            await initMap(canvas_id)
        } finally {
            endLocalChange({ saved: true })
        }
    }

    const canvasFailed = canvasStatus === 'error' || error !== null
    const canvasReady = canvasStatus === 'ready' && !canvasFailed
    const canvasEmpty =
        canvasReady &&
        ordered.length > 0 &&
        ordered.every((key) => columns[key].length === 0)
    const showOverflow = canvasReady && pageOverflow

    return (
        <div className='flex h-full gap-2 overflow-hidden bg-background p-4 print:block print:h-auto print:overflow-visible print:bg-paper print:p-0'>
            <Sheet
                modal={true}
                defaultOpen={false}
                onOpenChange={setIsEditsheetOpen}
                open={isEditsheetOpen}
            >
                <SheetContent className='overflow-y-auto max-h-screen'>
                    <SheetHeader>
                        <SheetTitle>Set values</SheetTitle>
                        <SheetDescription>
                            Customize your block
                            {selectedFields.some((field) => field.required)
                                ? '. Fields marked * are required.'
                                : null}
                        </SheetDescription>
                    </SheetHeader>
                    <form
                        className='grid gap-4 py-4'
                        onSubmit={async (e) => {
                            e.preventDefault()
                            const formData = new FormData(e.currentTarget)

                            // Convert FormData to a plain object
                            const formObject = Object.fromEntries(
                                formData.entries()
                            ) as Record<string, any>

                            // Process the "tags" field
                            if (typeof formObject.tags === 'string') {
                                formObject.tags = formObject.tags
                                    .split(',')
                                    .map((tag: string) => tag.trim())
                                    .filter((tag: string) => tag)
                            }

                            console.log(formObject)

                            startLocalChange()
                            try {
                                if (user?.id) {
                                    await updateBlock(blockId, formObject)
                                }
                                await initMap(canvas_id)
                            } finally {
                                endLocalChange({ saved: true })
                            }
                        }}
                    >
                        {selectedFields.map((field) => {
                            if (field.type === 'tags') {
                                return (
                                    <div
                                        className='grid grid-cols-6 items-center gap-1'
                                        key={field.key}
                                    >
                                        <Label
                                            htmlFor={field.key}
                                            className='overflow-hidden col-span-2'
                                        >
                                            {field.label}
                                        </Label>
                                        <TagInput
                                            name={field.key}
                                            style={{
                                                gridColumn: 'span 4',
                                            }}
                                            placeholder={field.placeholder}
                                            defaultValue={tags}
                                        />
                                    </div>
                                )
                            } else {
                                const content: string = (
                                    selectedContent as Record<string, any>
                                )?.[field.key]

                                return (
                                    <div
                                        className='grid grid-cols-6 items-start gap-1'
                                        key={field.key}
                                    >
                                        <Label
                                            htmlFor={field.key}
                                            className='overflow-hidden col-span-2 py-3'
                                        >
                                            {field.label}
                                            {field.required ? (
                                                <RequiredMark />
                                            ) : null}
                                        </Label>
                                        <FieldInput
                                            required={field.required}
                                            field={field}
                                            className='col-span-4'
                                            defaultValue={content}
                                        />
                                    </div>
                                )
                            }
                        })}
                        <SheetFooter>
                            <SheetClose>
                                <Button
                                    type='button'
                                    onClick={async () => {
                                        await deleteBlockState(
                                            canvas_id,
                                            blockId,
                                            columnNumber
                                        )
                                        await initMap(canvas_id)
                                    }}
                                >
                                    Delete
                                </Button>
                            </SheetClose>
                            <SheetClose asChild>
                                <Button type='submit'>Save changes</Button>
                            </SheetClose>
                        </SheetFooter>
                    </form>
                </SheetContent>
            </Sheet>

            <div className='min-w-0 flex-1 overflow-auto print:overflow-visible'>
                {showOverflow ? (
                    <div
                        role='status'
                        className='sticky left-0 top-0 z-20 mb-2 flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-foreground shadow-sm print:hidden'
                    >
                        <TriangleAlert className='size-4 shrink-0 text-destructive' />
                        Content runs past one page. Move or remove the blocks
                        below the dashed line to fit it on one page.
                    </div>
                ) : null}
                <div
                    ref={sheetRef}
                    className='canvas-sheet relative mx-auto mb-4 mt-7 min-h-[var(--canvas-page-height)] bg-paper shadow-md ring-1 ring-border print:my-0 print:min-h-0 print:shadow-none print:ring-0'
                >
                    <DragDropContext
                        onBeforeCapture={() =>
                            finishBlockAnimations(sheetRef.current)
                        }
                        onBeforeDragStart={startLocalChange}
                        onDragEnd={onDragEnd}
                    >
                        {Object.keys(columns).length != 0 ? (
                            <div className='canvas-columns'>
                                {ordered.map((key: string) => (
                                    <List
                                        listId={key}
                                        items={columns[key]}
                                        key={key}
                                    />
                                ))}
                            </div>
                        ) : null}
                    </DragDropContext>
                    <PageStartMarker />
                    <PageEndMarker overflowing={showOverflow} />
                    {canvasEmpty ? <EmptyCanvasHint /> : null}
                    {canvasFailed ? (
                        <CanvasError onRetry={retryCanvas} />
                    ) : canvasStatus === 'loading' ? (
                        <CanvasSkeleton />
                    ) : null}
                </div>
            </div>
            <div className='shrink-0 bg-muted py-2 border-2 rounded-md border-border overflow-y-auto overflow-x-hidden [scrollbar-gutter:stable] print:hidden'>
                <div
                    aria-busy={isAddingBlock}
                    className={`box-content flex w-canvas-block flex-col gap-1 overflow-x-clip px-2 transition-opacity ${isAddingBlock ? 'pointer-events-none opacity-60' : ''}`}
                >
                    <p className='font-medium text-center py-2 text-foreground'>
                        Click on the component that you would like to use.
                    </p>

                    {templateStatus === 'loading' ? (
                        <PickerSkeleton />
                    ) : templateStatus === 'error' ? (
                        <div
                            role='alert'
                            className='flex flex-col items-center gap-3 px-4 py-8 text-center'
                        >
                            <CircleAlert className='size-6 text-destructive' />
                            <p className='text-sm text-foreground'>
                                Couldn&apos;t load the block types.
                            </p>
                            <Button variant='outline' onClick={retryTemplates}>
                                <RotateCw className='mr-2 size-4' />
                                Retry
                            </Button>
                        </div>
                    ) : templates.length === 0 ? (
                        <p className='px-4 py-8 text-center text-sm text-muted-foreground'>
                            No block types available
                        </p>
                    ) : (
                        templates.map((selection) => (
                            <div key={selection.id}>{selection.component}</div>
                        ))
                    )}
                </div>
            </div>

            {/* 

            <div className='col-span-1 flex flex-col'>
                <div>Choose your block</div>

                <div>Make changes to your profile here.</div>

                <Button onClick={addColumn}>add a column</Button>
                <Button
                    onClick={() =>
                        addItem('column-0', {
                            id: (Math.random() + 1).toString(36).substring(7),
                            component: (
                                <InfoBlock_L
                                    onBlockClick={() => {}}
                                    block_data={block_data}
                                ></InfoBlock_L>
                            ),
                        })
                    }
                >
                    add an item
                </Button>
                <Button onClick={() => console.log(columns)}>3</Button>
                <Button onClick={() => addItem('column-0', initial[1])}>
                    4
                </Button>
                <Button onClick={showdata}>5</Button>
                <Button>6</Button>
            </div> */}

            {/* <div className='flex-shrink-0 flex-grow bg-gray-200'></div> */}
        </div>
    )
}

type LoadStatus = 'loading' | 'ready' | 'error'

// Screen readers get "required" from the input itself.
function RequiredMark() {
    return (
        <span aria-hidden className='ml-0.5 text-destructive'>
            *
        </span>
    )
}

function PageStartMarker() {
    return (
        <div
            aria-hidden
            className='pointer-events-none absolute inset-x-0 top-0 z-10 border-t-2 border-dashed border-primary/60 print:hidden'
        >
            <span className='absolute bottom-full right-2 rounded-t bg-primary px-1.5 py-0.5 text-xs font-medium text-primary-foreground'>
                Start of page 1
            </span>
        </div>
    )
}

function PageEndMarker({ overflowing }: { overflowing: boolean }) {
    return (
        <>
            <div
                aria-hidden
                className={`pointer-events-none absolute inset-x-0 top-[calc(var(--canvas-page-height)_-_2px)] z-10 border-t-2 border-dashed print:hidden ${
                    overflowing ? 'border-destructive' : 'border-primary/60'
                }`}
            >
                <span
                    className={`absolute bottom-full right-2 rounded-t px-1.5 py-0.5 text-xs font-medium ${
                        overflowing ? 'bg-destructive text-destructive-foreground' : 'bg-primary text-primary-foreground'
                    }`}
                >
                    End of page 1
                </span>
            </div>
            {overflowing ? (
                <div
                    aria-hidden
                    className='pointer-events-none absolute inset-x-0 bottom-0 top-[var(--canvas-page-height)] z-10 bg-destructive/5 [background-image:repeating-linear-gradient(-45deg,hsl(var(--destructive)/0.15)_0_8px,transparent_8px_16px)] print:hidden'
                />
            ) : null}
        </>
    )
}

function EmptyCanvasHint() {
    return (
        <div className='pointer-events-none absolute inset-x-0 top-0 flex justify-center px-8 pt-40 print:hidden'>
            <div className='flex max-w-sm flex-col items-center gap-2 rounded-lg border-2 border-dashed border-border bg-paper px-8 py-10 text-center'>
                <MousePointerClick className='size-8 text-primary' />
                <p className='font-medium text-foreground'>
                    Add your first block from the panel on the right
                </p>
                <p className='text-sm text-muted-foreground'>
                    Click a block to place it on the page, then drag blocks to
                    arrange them.
                </p>
            </div>
        </div>
    )
}

function CanvasError({ onRetry }: { onRetry: () => void }) {
    return (
        <div className='absolute inset-0 z-10 flex justify-center bg-paper px-8 pt-40 print:hidden'>
            <div
                role='alert'
                className='flex max-w-sm flex-col items-center gap-3 text-center'
            >
                <CircleAlert className='size-8 text-destructive' />
                <p className='font-medium text-foreground'>
                    We couldn&apos;t load this canvas
                </p>
                <p className='text-sm text-muted-foreground'>
                    Check your connection and try again.
                </p>
                <Button onClick={onRetry}>
                    <RotateCw className='mr-2 size-4' />
                    Retry
                </Button>
            </div>
        </div>
    )
}

function CanvasSkeleton() {
    const columns = [
        ['h-[236px]', 'h-[140px]'],
        ['h-[140px]', 'h-[236px]'],
    ]
    return (
        <div
            role='status'
            aria-label='Loading canvas'
            className='canvas-columns absolute inset-0 z-10 bg-paper p-[var(--canvas-gutter)] print:hidden'
        >
            {columns.map((heights, column) => (
                <div key={column} className='flex w-canvas-block shrink-0 flex-col gap-2'>
                    {heights.map((height, index) => (
                        <div
                            key={index}
                            className={`${height} animate-pulse rounded-lg bg-muted`}
                        />
                    ))}
                </div>
            ))}
        </div>
    )
}

function PickerSkeleton() {
    const heights = ['h-[236px]', 'h-[140px]', 'h-[236px]', 'h-[140px]']
    return (
        <div
            role='status'
            aria-label='Loading block types'
            className='flex flex-col gap-1'
        >
            {heights.map((height, index) => (
                <div
                    key={index}
                    className={`${height} w-canvas-block animate-pulse rounded-lg bg-background/60`}
                />
            ))}
        </div>
    )
}
