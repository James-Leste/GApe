/** @format */

import type { ItemMap } from './types'

const ANIMATION_ID = 'remote-block-move'
// Slow enough to follow by eye: pick up, carry across, put down.
const DURATION = 1000
const GLIDE = 'cubic-bezier(0.45, 0, 0.25, 1)'

interface Position {
    x: number
    y: number
}

const getIds = (columns: ItemMap, key: string) =>
    (columns[key] ?? []).map((item) => item.id)

/** Longest common subsequence: the blocks that kept their order. */
function keptInOrder(before: string[], after: string[]): Set<string> {
    const lengths = Array.from({ length: before.length + 1 }, () =>
        new Array<number>(after.length + 1).fill(0)
    )
    for (let i = before.length - 1; i >= 0; i--) {
        for (let j = after.length - 1; j >= 0; j--) {
            lengths[i][j] =
                before[i] === after[j]
                    ? lengths[i + 1][j + 1] + 1
                    : Math.max(lengths[i + 1][j], lengths[i][j + 1])
        }
    }
    const kept = new Set<string>()
    let i = 0
    let j = 0
    while (i < before.length && j < after.length) {
        if (before[i] === after[j]) {
            kept.add(before[i])
            i++
            j++
        } else if (lengths[i + 1][j] >= lengths[i][j + 1]) {
            i++
        } else {
            j++
        }
    }
    return kept
}

/** Blocks that were picked up and moved, not just pushed aside by another one. */
export function getMovedBlocks(before: ItemMap, after: ItemMap): Set<string> {
    const existing = new Set(
        Object.keys(before).flatMap((key) => getIds(before, key))
    )
    const moved = new Set<string>()
    Object.keys(after).forEach((key) => {
        const ids = getIds(after, key)
        const kept = keptInOrder(getIds(before, key), ids)
        ids.forEach((id) => {
            if (existing.has(id) && !kept.has(id)) moved.add(id)
        })
    })
    return moved
}

function getBlockPositions(sheet: HTMLElement) {
    // Relative to the sheet, so scrolling doesn't count as movement.
    const origin = sheet.getBoundingClientRect()
    const positions = new Map<string, Position>()
    sheet
        .querySelectorAll<HTMLElement>('[data-rfd-draggable-id]')
        .forEach((element) => {
            const { left, top } = element.getBoundingClientRect()
            positions.set(element.dataset.rfdDraggableId!, {
                x: left - origin.left,
                y: top - origin.top,
            })
        })
    return positions
}

/** Jump to the end of running moves, so the drag library measures real positions. */
export function finishBlockAnimations(sheet: HTMLElement | null) {
    sheet
        ?.getAnimations({ subtree: true })
        .filter((animation) => animation.id === ANIMATION_ID)
        .forEach((animation) => animation.finish())
}

/**
 * Runs `update`, which must change the DOM synchronously, then slides every block
 * from its old place to its new one. Moved blocks are lifted as if dragged.
 */
export function animateBlockChanges(
    sheet: HTMLElement,
    movedBlocks: Set<string>,
    update: () => void,
    duration = DURATION
) {
    // Measured mid-animation on purpose: a new change continues from there.
    const before = getBlockPositions(sheet)
    update()
    finishBlockAnimations(sheet)

    const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches
    const after = getBlockPositions(sheet)
    sheet
        .querySelectorAll<HTMLElement>('[data-rfd-draggable-id]')
        .forEach((element) => {
            const id = element.dataset.rfdDraggableId!
            const frames = getFrames(
                before.get(id),
                after.get(id)!,
                movedBlocks.has(id),
                reduceMotion
            )
            if (frames) {
                element.animate(frames, {
                    id: ANIMATION_ID,
                    duration,
                })
            }
        })
}

function getFrames(
    from: Position | undefined,
    to: Position,
    moved: boolean,
    reduceMotion: boolean
): Keyframe[] | undefined {
    if (!from) return [{ opacity: 0 }, { opacity: 1 }]

    if (reduceMotion) {
        // No movement, but still show which blocks changed place.
        if (!moved) return
        const radius = { borderRadius: '0.5rem' }
        return [
            { ...radius, boxShadow: '0 0 0 4px hsl(var(--primary) / 0.9)' },
            { ...radius, boxShadow: '0 0 0 4px hsl(var(--primary) / 0)' },
        ]
    }

    const x = from.x - to.x
    const y = from.y - to.y
    if (Math.abs(x) < 1 && Math.abs(y) < 1) return

    if (!moved) {
        const start = { transform: `translate(${x}px, ${y}px)` }
        const end = { transform: 'translate(0, 0)' }
        return [
            start,
            { ...start, offset: 0.2, easing: GLIDE },
            { ...end, offset: 0.75 },
            end,
        ]
    }

    const base = { zIndex: 20, borderRadius: '0.5rem' }
    const flat = { ...base, boxShadow: '0 0 0 0 rgb(0 0 0 / 0)' }
    const lifted = { ...base, boxShadow: '0 16px 32px -8px rgb(0 0 0 / 0.4)' }
    return [
        {
            ...flat,
            transform: `translate(${x}px, ${y}px) scale(1)`,
            easing: 'ease-out',
        },
        {
            ...lifted,
            transform: `translate(${x}px, ${y}px) scale(1.03)`,
            offset: 0.15,
            easing: GLIDE,
        },
        {
            ...lifted,
            transform: 'translate(0, 0) scale(1.03)',
            offset: 0.85,
            easing: 'ease-in',
        },
        { ...flat, transform: 'translate(0, 0) scale(1)' },
    ]
}
